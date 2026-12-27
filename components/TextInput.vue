<template>
    <div class="text-input flex-col-1">
        <label :for="inputId">{{ data.prompt }}</label>
        <input :id="inputId" ref="inputRef" v-model="data.value" type="text" class="w-full outline-hidden"
            autocomplete="off" :maxlength="data.maxLength" :required="data.required" :readonly="formStore.isFormReady"
            @keyup.enter="handleEnter">
    </div>
</template>

<script setup lang="ts">
import type { Question } from '~/interfaces/Question';
import { useFormStore } from '~/stores/form'

const props = defineProps<{ data: Question; index: number }>();

// Store
const formStore = useFormStore();

// State
const inputId = `question-${props.data.name}`;
const inputRef = ref<HTMLInputElement | null>(null);

// Methods
const handleEnter = () => {
    if (props.data.required && !props.data.value.trim()) {
        inputRef.value?.reportValidity();
        return;
    }
    formStore.completeQuestion(props.index);
};

// Lifecycle
onMounted(() => {
    inputRef.value?.focus();
});
</script>
