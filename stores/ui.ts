import { defineStore } from 'pinia';

// Global Store
export const useUiStore = defineStore('ui', () => {
  // State
  const indicator = '>>>>>> ';
  const theme = useCookie('auto-readme-theme', {
    default: () => 'hacker',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });

  // Methods
  const setTheme = (value: string) => {
    theme.value = value;
  };

  return {
    indicator,
    theme,
    setTheme,
  };
});
