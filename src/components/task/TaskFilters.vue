<template>
  <div class="filter-section mb-4">
    <v-btn
      :class="{ 'bg-primary': modelValue === 'all' }"
      variant="tonal"
      @click="$emit('update:modelValue', 'all')"
    >
      Все ({{ total }})
    </v-btn>

    <v-btn
      :class="{ 'bg-primary': modelValue === 'active' }"
      variant="tonal"
      @click="$emit('update:modelValue', 'active')"
    >
      Активные ({{ active }})
    </v-btn>

    <v-btn
      :class="{ 'bg-primary': modelValue === 'completed' }"
      variant="tonal"
      @click="$emit('update:modelValue', 'completed')"
    >
      Завершённые ({{ completed }})
    </v-btn>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: 'all' | 'active' | 'completed'
  total: number
  active: number
  completed: number
}>()

defineEmits<{
  (e: 'update:modelValue', value: 'all' | 'active' | 'completed'): void
}>()
</script>
