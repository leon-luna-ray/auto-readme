<template>
    <div role="group" :aria-label="label">
        <span aria-hidden="true">[</span>
        <button type="button" aria-label="Yes" :class="buttonClasses" :disabled="isComplete" @click="handleTrue">Y</button>
        <span aria-hidden="true"> / </span>
        <button type="button" aria-label="No" :class="buttonClasses" :disabled="isComplete" @click="handleFalse">N</button>
        <span aria-hidden="true">]</span>
    </div>
</template>

<script setup lang="ts">
import { useUiStore } from '~/stores/ui';

defineProps<{ label: string }>();
const emit = defineEmits<{ true: []; false: [] }>();

// Store
const ui = useUiStore();

// State
const isComplete = ref(false);

// Computed
const buttonClasses = computed(() => isComplete.value ? '' : {
    'hover:cursor-pointer hover:p-1': true,
    'hover:bg-hacker-green hover:text-black': ui.theme === 'hacker',
    'hover:bg-white hover:text-bsod-blue': ui.theme === 'bsod',
    'hover:bg-black hover:text-white': ui.theme === 'basic',
});

// Methods
const handleTrue = () => {
    if (isComplete.value) return;
    isComplete.value = true;
    emit('true');
};
const handleFalse = () => {
    if (isComplete.value) return;
    isComplete.value = true;
    emit('false');
};
const handleKeyup = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (key === 'y') handleTrue();
    if (key === 'n') handleFalse();
};

// Lifecycle
onMounted(() => {
    window.addEventListener('keyup', handleKeyup);
});
onBeforeUnmount(() => {
    window.removeEventListener('keyup', handleKeyup);
});
</script>
