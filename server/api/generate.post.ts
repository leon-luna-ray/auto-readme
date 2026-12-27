import { content } from '../../lib/content';

const MODEL = 'gemini-3.5-flash-lite';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const MAX_BODY_BYTES = 32_000;

type Limiter = { limit: (options: { key: string }) => Promise<{ success: boolean }> };
type GeminiResponse = { candidates?: { content?: { parts?: { text?: string }[] } }[] };

const parseAnswers = (body: unknown) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid request' });
  }

  return Object.fromEntries(content.questions.map(({ name, maxLength, required }) => {
    const value = (body as Record<string, unknown>)[name] ?? '';
    if (typeof value !== 'string' || value.length > maxLength || (required && !value.trim())) {
      throw createError({ statusCode: 400, statusMessage: `Invalid ${name}` });
    }
    return [name, value.trim()];
  }));
};

const buildPrompt = (answers: Record<string, string>) => `
Generate a professional README.md file in Markdown format using the following details:

Project Title: ${answers.title}
Description: ${answers.description || 'Not provided'}
Technologies: ${answers.technologies || 'Not provided'}
App URL: ${answers.appUrl || 'Not provided'}
Repo URL: ${answers.repoUrl || 'Not provided'}
Image URL: ${answers.imageUrl || 'Not provided'}

Structure the README with clear headings such as 'Description', 'Technologies', 'Installation', 'Usage', 'Contributing', and 'License' based on the user's input.
Leave out anything that was not provided. Do not invent features, links, commands or a license.
Return only the contents of the file, without a code fence around it.
`;

// Gemini sometimes wraps the whole file in a code fence anyway
const stripFence = (text: string) => text.trim().replace(/^```(?:markdown|md)\n([\s\S]*)\n```$/, '$1');

export default defineEventHandler(async (event) => {
  const limiter = event.context.cloudflare?.env?.API_LIMITER as Limiter | undefined;
  if (limiter) {
    const { success } = await limiter.limit({ key: getHeader(event, 'cf-connecting-ip') ?? 'unknown' });
    if (!success) {
      setHeader(event, 'Retry-After', 60);
      throw createError({ statusCode: 429, statusMessage: 'Too many requests' });
    }
  }

  if (Number(getHeader(event, 'content-length') ?? 0) > MAX_BODY_BYTES) {
    throw createError({ statusCode: 413, statusMessage: 'Request too large' });
  }

  const answers = parseAnswers(await readBody(event).catch(() => null));

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('GEMINI_API_KEY is not set');
    throw createError({ statusCode: 500, statusMessage: 'Server not configured' });
  }

  let markdown = '';
  try {
    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({ contents: [{ parts: [{ text: buildPrompt(answers) }] }] }),
      signal: AbortSignal.timeout(60_000),
    });
    if (!response.ok) throw new Error(`Gemini returned ${response.status}: ${(await response.text()).slice(0, 300)}`);

    const data = await response.json() as GeminiResponse;
    markdown = stripFence(data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('') ?? '');
    if (!markdown) throw new Error('Gemini returned no text');
  } catch (error) {
    console.error('README generation failed:', error);
    throw createError({ statusCode: 502, statusMessage: 'Could not generate a README' });
  }

  return { markdown };
});
