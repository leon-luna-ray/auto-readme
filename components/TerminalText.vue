<template>
    <div class="terminal-text text-[1.25rem]">
        <div v-for="(line, index) in lines" :key="index" class="max-sm:inline"
            :class="{ 'opacity-0 motion-reduce:opacity-100': index >= visibleCount }">
            {{ line + ' ' }}
        </div>
    </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ string: string; speed?: number }>(), { speed: 100 });

const WORDS_PER_LINE = 10;

// State
const visibleCount = ref(0);
const timers: ReturnType<typeof setTimeout>[] = [];

// Computed
const lines = computed(() => {
    const words = props.string.split(' ');
    const result: string[] = [];
    for (let i = 0; i < words.length; i += WORDS_PER_LINE) {
        result.push(words.slice(i, i + WORDS_PER_LINE).join(' '));
    }
    return result;
});

// Lifecycle
onMounted(() => {
    lines.value.forEach((_line, index) => {
        timers.push(setTimeout(() => {
            visibleCount.value = index + 1;
        }, index * props.speed));
    });
});
onBeforeUnmount(() => timers.forEach(clearTimeout));
</script>
