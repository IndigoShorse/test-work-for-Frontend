<template>
  <v-form @submit.prevent="handleSubmit" class="mb-6">
    <v-text-field
      v-model="newTaskTitle"
      label="Новая задача"
      :rules="[value => !!value || 'Введите текст задачи']"
      maxLength="255"
      variant="outlined"
      validate-on="submit"
      density="comfortable"
    />
    <v-btn type="submit" color="primary" class="mt-2">Добавить</v-btn>
  </v-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'submit', newTaskTitle: string): void
}>()

const newTaskTitle = ref('')

const handleSubmit = () => {
  if (!newTaskTitle.value.trim()) return

  emit('submit', newTaskTitle.value)
  newTaskTitle.value = ''
}
</script>
