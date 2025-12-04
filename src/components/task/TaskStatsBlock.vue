<template>
  <v-card class="mt-6">
    <v-card-text>
      <p>Всего задач: {{ total }}</p>
      <p>Активных: {{ active }}</p>
      <p>Завершенных: {{ completed }}</p>
      <p>Процент завершения: {{ percentage }}%</p>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
defineProps<{
  total: number
  active: number
  completed: number
  percentage: string | number
}>()
</script>
