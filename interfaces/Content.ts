import type { FormQuestion } from './FormQuestion';

export interface Content {
  title: string;
  intro: string;
  ready_text: string;
  download_text: string;
  generating_text: string;
  done_text: string;
  retry_text: string;
  questions: FormQuestion[];
}
