<template>
  <Header />
  <NuxtPage />
  <Footer />
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useUiStore } from '~/stores/ui';

const { theme } = storeToRefs(useUiStore())

const themeColors: Record<string, string> = {
  hacker: '#000000',
  bsod: '#0000aa',
  basic: '#ffffff',
}

useHead({
  bodyAttrs: {
    class: () => theme.value || 'hacker'
  },
  meta: [
    { name: 'theme-color', content: () => themeColors[theme.value] ?? '#000000' },
  ],
})
</script>
