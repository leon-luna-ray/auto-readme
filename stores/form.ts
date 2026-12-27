import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

import type { Question } from '~/interfaces/Question';
import { content } from '~/lib/content';

type Status = 'idle' | 'generating' | 'done' | 'error';

const ERROR_TEXT = 'Something went wrong and your README was not created.';
const RATE_LIMIT_TEXT = 'Too many requests. Wait a minute before trying again.';

const downloadMarkdown = (markdown: string) => {
  const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'README.md';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

export const useFormStore = defineStore('form', () => {
  // State
  const isFormStarted = ref(false);
  const questions = ref<Question[]>(content.questions.map((question) => ({ ...question, value: '' })));
  const activeIndex = ref(0);
  const status = ref<Status>('idle');
  const errorText = ref('');

  // Computed
  const displayQuestions = computed(() => questions.value.slice(0, activeIndex.value + 1));
  const isFormReady = computed(() => activeIndex.value >= questions.value.length);

  // Methods
  const startForm = () => {
    isFormStarted.value = true;
  };

  const completeQuestion = (index: number) => {
    if (index === activeIndex.value) activeIndex.value++;
  };

  const handleSubmit = async () => {
    if (status.value === 'generating') return;
    status.value = 'generating';

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(questions.value.map(({ name, value }) => [name, value]))),
      });

      if (!response.ok) {
        errorText.value = response.status === 429 ? RATE_LIMIT_TEXT : ERROR_TEXT;
        status.value = 'error';
        return;
      }

      const { markdown } = await response.json() as { markdown: string };
      downloadMarkdown(markdown);
      status.value = 'done';
    } catch {
      errorText.value = ERROR_TEXT;
      status.value = 'error';
    }
  };

  return {
    activeIndex,
    displayQuestions,
    errorText,
    isFormReady,
    isFormStarted,
    questions,
    status,
    completeQuestion,
    handleSubmit,
    startForm,
  };
});
