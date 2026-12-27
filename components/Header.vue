<template>
    <header>
        <div class="container flex flex-wrap justify-between items-center gap-x-4">
            <h1>{{ content.title }}</h1>
            <ThemeControls />
        </div>
    </header>
</template>

<script setup lang="ts">
import { content } from '~/lib/content'
</script>
