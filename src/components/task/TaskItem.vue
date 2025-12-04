
<template>
  <v-list-item>
    <template v-slot:prepend>
      <v-checkbox
        :model-value="task.completed"
        @update:model-value="$emit('toggle', task.id)"
        density="comfortable"
      />
    </template>

    <v-list-item-title
      :class="{ 'text-decoration-line-through text-grey': task.completed }"
      class="font-weight-medium"
    >
      {{ task.title }}
    </v-list-item-title>
    <v-list-item-subtitle>
      Создано: {{ formatDate(task.createdAt) }}
      | Обновлено: {{ formatDate(task.updatedAt) }}
      <span v-if="task.completed">
                          | Завершено: {{ formatDate(task.completedAt) }}
                        </span>
    </v-list-item-subtitle>

    <template v-slot:append>
      <div v-if="isPending" class="deletion-pending">
        <v-chip color="error" size="small" class="mr-2">
          Удаление через {{ timeLeft || 10 }}
        </v-chip>
        <v-btn
          @click="$emit('cancel', task.id)"
          variant="text"
          color="warning"
          size="small"
        >
          Отмена
        </v-btn>
      </div>
      <v-btn
        v-else
        icon
        @click="$emit('delete', task.id)"
        variant="text"
        color="error"
        size="small"
      >
        <v-icon>mdi-delete</v-icon>
      </v-btn>
    </template>
  </v-list-item>
</template>

<script setup lang="ts">

interface ITask {
  updatedAt: Date
  id: number
  title: string
  completed: boolean
  createdAt: Date
  completedAt: Date | null
}

defineProps<{
  task: ITask
  isPending: boolean
  timeLeft?: number
}>()

defineEmits<{
  (e: 'toggle', id: number): void
  (e: 'delete', id: number): void
  (e: 'cancel', id: number): void
}>()

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})

const formatDate = (date: Date | null) => {
  if (!date) return '—'
  return dateFormatter.format(new Date(date))
}
</script>
