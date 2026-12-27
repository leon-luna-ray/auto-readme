<template>
  <div class="py-4 grow">
    <div class="container">
      <main class="main flex-col-2">
        <div class="intro flex-col-2">
          <TerminalText :string="content.intro" :speed="500" />
          <div v-if="isReady" class="flex flex-wrap gap-x-4">
            <p><span v-if="!formStore.isFormStarted" class="indicator" aria-hidden="true">{{ ui.indicator }}</span> {{
              content.ready_text }}</p>
            <BooleanSelector :label="content.ready_text" @true="formStore.startForm" @false="reloadPage" />
          </div>
        </div>
        <Form v-if="formStore.isFormStarted" />

        <div ref="statusRef" class="flex-col-1" aria-live="polite">
          <div v-if="formStore.isFormReady" class="flex flex-wrap gap-x-4">
            <p><span v-if="status === 'idle'" class="indicator" aria-hidden="true">{{ ui.indicator }}</span> {{
              content.download_text }}</p>
            <BooleanSelector :label="content.download_text" @true="formStore.handleSubmit" @false="reloadPage" />
          </div>
          <p v-if="status === 'generating'"><span class="indicator" aria-hidden="true">{{ ui.indicator }}</span> {{
            content.generating_text }}</p>
          <p v-if="status === 'done'">{{ content.done_text }}</p>
          <template v-if="status === 'error'">
            <p>{{ formStore.errorText }}</p>
            <div class="flex flex-wrap gap-x-4">
              <p><span class="indicator" aria-hidden="true">{{ ui.indicator }}</span> {{ content.retry_text }}</p>
              <BooleanSelector :label="content.retry_text" @true="formStore.handleSubmit" @false="reloadPage" />
            </div>
          </template>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useUiStore } from '~/stores/ui'
import { useFormStore } from '~/stores/form'

import { content } from '~/lib/content'

import BooleanSelector from '~/components/BooleanSelector.vue'
import Form from '~/components/Form.vue'
import TerminalText from '~/components/TerminalText.vue'

// Store
const ui = useUiStore();
const formStore = useFormStore();

// State
const { isFormReady, status } = storeToRefs(formStore);
const isReady = ref(false);
const statusRef = ref<HTMLElement | null>(null);

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Methods
const reloadPage = () => {
  location.reload()
}

// Watchers
watch([isFormReady, status], () => {
  statusRef.value?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'end' });
}, { flush: 'post' })

// Lifecycle
onMounted(() => {
  setTimeout(() => {
    isReady.value = true;
  }, prefersReducedMotion() ? 0 : 2000);
})
</script>
