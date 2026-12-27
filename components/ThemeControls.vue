<template>
    <div class="flex gap-x-4" role="group" aria-label="Theme">
        <button v-for="option in themes" :key="option.name" type="button" class="theme-btn" :class="option.classes"
            :aria-label="option.label" :aria-pressed="ui.theme === option.name" @click="ui.setTheme(option.name)"></button>
    </div>
</template>

<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore();

const themes = [
    { name: 'hacker', label: 'Hacker green', classes: 'bg-hacker-green' },
    { name: 'bsod', label: 'Blue screen', classes: 'bg-bsod-blue border border-white' },
    { name: 'basic', label: 'Black on white', classes: 'bg-white border border-black' },
];
</script>
