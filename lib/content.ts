import type { Content } from '../interfaces/Content';

export const content: Content = {
  title: 'Auto-README',
  intro: 'This application will automatically generate a README.md file for use in your development projects. Simply answer a few questions about your project and Auto-README will create your file for you!',
  ready_text: 'Are you ready to start?',
  download_text: 'Are you ready to download your README?',
  generating_text: 'Generating your README...',
  done_text: 'Done! Your README.md has been downloaded.',
  retry_text: 'Try again?',
  questions: [
    {
      name: 'title',
      prompt: 'What is the project title?',
      maxLength: 150,
      required: true,
    },
    {
      name: 'description',
      prompt: 'A short description of the project',
      maxLength: 2000,
    },
    {
      name: 'technologies',
      prompt: 'What technologies does your project use?',
      maxLength: 1000,
    },
    {
      name: 'appUrl',
      prompt: 'What is the project URL?',
      maxLength: 500,
    },
    {
      name: 'repoUrl',
      prompt: 'What is the project repository URL?',
      maxLength: 500,
    },
    {
      name: 'imageUrl',
      prompt: 'What is the project image URL or file path?',
      maxLength: 500,
    },
  ],
};
