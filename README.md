# Auto-README

[![Deploy to Cloudflare Workers](https://github.com/leon-luna-ray/auto-readme/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/leon-luna-ray/auto-readme/actions/workflows/deploy.yml)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fauto-readme.rayluna.app&label=website)](https://auto-readme.rayluna.app/)
[![Last commit](https://img.shields.io/github/last-commit/leon-luna-ray/auto-readme/main)](https://github.com/leon-luna-ray/auto-readme/commits/main)
[![Node version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fleon-luna-ray%2Fauto-readme%2Fmain%2Fpackage.json&query=%24.engines.node&label=node&color=339933)](./package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow)](https://opensource.org/licenses/MIT)

Answer a few questions about your project in a retro terminal, and Google Gemini writes a `README.md` for you to download. It started as a Node.js command-line tool and is now a web app.

[🚀 https://auto-readme.rayluna.app/](https://auto-readme.rayluna.app/)

![Auto-README with a finished set of answers in the green hacker theme](./docs/images/auto-readme.png)

## Features

- **Six questions:** title, description, technologies, app URL, repo URL and image. Only the title is required.
- **AI-written file:** Gemini turns the answers into a structured README, which downloads as `README.md`.
- **Three themes:** hacker green, blue screen, and black on white. Your choice is remembered.
- **Keyboard friendly:** press <kbd>Y</kbd> or <kbd>N</kbd> at each prompt and <kbd>Enter</kbd> after each answer.

## Setup

You need [pnpm](https://pnpm.io/installation) and the Node version in `.nvmrc`.

1. Create an API key in [Google AI Studio](https://aistudio.google.com/).
2. Copy `.env.example` to `.env` and set `GEMINI_API_KEY` to the key.
3. Install and run:

   ```sh
   pnpm install
   pnpm dev
   ```

The app runs at `http://localhost:3000`.

| Command | What it does |
|---|---|
| `pnpm typecheck` | Checks types |
| `pnpm build` | Builds the Worker |
| `pnpm preview` | Builds, then runs the Worker locally |

## Deployment

One Cloudflare Worker serves the site and the API. Pushing to `main` deploys it with GitHub Actions. The repo's `production` environment needs:

- Secrets: `CLOUDFLARE_API_TOKEN` and `GEMINI_API_KEY`
- Variable: `CLOUDFLARE_ACCOUNT_ID`

## Technologies

- Nuxt and Vue
- TypeScript
- Tailwind CSS
- Pinia
- Google Gemini
- Cloudflare Workers
- GitHub Actions

## License

This project is licensed under the [MIT](https://opensource.org/licenses/MIT) license.

## Links

- Live site: [https://auto-readme.rayluna.app/](https://auto-readme.rayluna.app/)
- App URL: [https://auto-readme.leon-luna-ray.workers.dev/](https://auto-readme.leon-luna-ray.workers.dev/)
- Repo: [https://github.com/leon-luna-ray/auto-readme/](https://github.com/leon-luna-ray/auto-readme/)

## Contact

Author: Ray Luna

- E-Mail: leon.luna.ray@gmail.com
- GitHub: [leon-luna-ray](https://github.com/leon-luna-ray/)
- Website: [https://www.rayluna.dev/](https://www.rayluna.dev/)
