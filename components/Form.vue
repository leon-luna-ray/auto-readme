<template>
    <form class="flex flex-col gap-y-4" @submit.prevent>
        <TextInput v-for="(question, index) in formStore.displayQuestions" :key="question.name" :data="question"
            :index="index" />
    </form>
</template>

<script setup lang="ts">
import { useFormStore } from '~/stores/form'

import TextInput from '~/components/TextInput.vue'

// Store
const formStore = useFormStore();
</script>
