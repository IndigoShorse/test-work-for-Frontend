<template>
  <v-list lines="two" class="elevation-1 rounded">
    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      :isPending="!!timers[task.id]"
      :timeLeft="timers[task.id]"
      @toggle="$emit('toggle', task.id)"
      @delete="$emit('delete', task.id)"
      @cancel="$emit('cancel', task.id)"
    />
  </v-list>
</template>

<script setup lang="ts">
import TaskItem from "@/components/task/TaskItem.vue";

interface ITask {
  updatedAt: Date
  id: number
  title: string
  completed: boolean
  createdAt: Date
  completedAt: Date | null
}

defineProps<{
  tasks: ITask[]
  timers: Record<number, number | undefined>
}>()

defineEmits<{
  (e: 'toggle', id: number): void
  (e: 'delete', id: number): void
  (e: 'cancel', id: number): void
}>()

</script>
