<template>
  <v-app>
    <v-app-bar color="white" density="compact">
      <img
        class="logo ml-12 mr-4"
        src="https://storage.yandexcloud.net/forlogo/logo.svg"
        alt="Logo not found"
      />
      <v-app-bar-title>Управление задачами</v-app-bar-title>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <v-row>
          <v-col cols="12" md="8">
            <v-container>
              <v-row>
                <v-col cols="12">
                  <h1 class="text-h4 mb-4">Мои задачи</h1>

                  <TaskFilters
                    v-model="currentFilter"
                    :total="taskStats.total"
                    :active="taskStats.active"
                    :completed="taskStats.completed"
                  />

                  <TaskForm @submit="addTask"/>

                  <TaskList
                    :tasks="filteredTasks"
                    :timers="Object.fromEntries(Object.entries(deletionTimers).map(([id, t]) => [id, t.timeLeft]))"
                    @toggle="toggleTask"
                    @delete="startDeletion"
                    @cancel="cancelDeletion"
                  />

                  <TaskStatsBlock
                    :active="taskStats.active"
                    :completed="taskStats.completed"
                    :total="taskStats.total"
                    :percentage="taskStats.percentage"
                  />
                </v-col>
              </v-row>
            </v-container>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import {ref, computed, onMounted} from 'vue'
import TaskFilters from "@/components/task/TaskFilters.vue"
import TaskForm from "@/components/task/TaskForm.vue";
import TaskList from "@/components/task/TaskList.vue";
import TaskStatsBlock from "@/components/task/TaskStatsBlock.vue";

interface DeletionTimer {
  timerId: number
  timeLeft: number
}

interface ITask {
  updatedAt: Date
  id: number
  title: string
  completed: boolean
  createdAt: Date
  completedAt: Date | null
}

const tasks = ref<ITask[]>([])
const currentFilter = ref<'all' | 'active' | 'completed'>('all')
const deletionTimers = ref<Record<number, DeletionTimer>>({})


const filteredTasks = computed(() => {
  switch (currentFilter.value) {
    case 'active':
      return tasks.value.filter(t => !t.completed)
    case 'completed':
      return tasks.value.filter(t => t.completed)
    default:
      return tasks.value
  }
})

const taskStats = computed(() => {
  const total = tasks.value.length
  const active = tasks.value.filter(t => !t.completed).length
  const completed = tasks.value.filter(t => t.completed).length
  const percentage = total > 0 ? (completed / total * 100).toFixed(1) : '0'
  return {total, active, completed, percentage}
})

const loadTasks = async () => {
  await new Promise(resolve => setTimeout(resolve, 300))
  tasks.value = [
    {
      id: 1,
      title: 'Изучить Vue 3 Composition API',
      completed: true,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-20'),
      completedAt: new Date('2024-01-20')
    },
    {
      id: 2,
      title: 'Написать тестовое задание',
      completed: false,
      createdAt: new Date('2024-02-01'),
      updatedAt: new Date('2024-02-01'),
      completedAt: null
    },
    {
      id: 3,
      title: 'Рефакторинг legacy кода',
      completed: false,
      createdAt: new Date('2024-02-10'),
      updatedAt: new Date('2024-02-10'),
      completedAt: null
    },
    {
      id: 4,
      title: 'Изучить Pinia и лучшие практики',
      completed: true,
      createdAt: new Date('2024-01-25'),
      updatedAt: new Date('2024-01-30'),
      completedAt: new Date('2024-01-30')
    }
  ]
}


const addTask = (title: string) => {
  const newTask: ITask = {
    id: Date.now(),
    title,
    completed: false,
    createdAt: new Date(),
    updatedAt: new Date(),
    completedAt: null
  }

  tasks.value.push(newTask)
}

const toggleTask = (id: number) => {
  const task = tasks.value.find(t => t.id === id)
  if (task) {
    task.completed = !task.completed
    task.updatedAt = new Date()
    task.completedAt = task.completed ? new Date() : null
  }
}

const startDeletion = (id: number) => {

  const timerId = window.setInterval(() => {
    if (deletionTimers.value[id]) {
      deletionTimers.value[id].timeLeft--

      if (deletionTimers.value[id].timeLeft <= 0) {
        tasks.value = tasks.value.filter(t => t.id !== id)

        const timer = deletionTimers.value[id]
        if (timer) {
          clearInterval(timer.timerId)
          delete deletionTimers.value[id]
        }
      }
    }
  }, 1000)

  deletionTimers.value[id] = {
    timerId,
    timeLeft: 10
  }
}

const cancelDeletion = (id: number) => {
  const timer = deletionTimers.value[id]
  if (timer) {
    clearInterval(timer.timerId)
    delete deletionTimers.value[id]
  }
}

onMounted(() => {
  loadTasks()
})

</script>
