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

                  <TaskFeed :feed="feed" />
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
import {onMounted} from 'vue'
import TaskFilters from "@/components/task/TaskFilters.vue"
import TaskForm from "@/components/task/TaskForm.vue";
import TaskList from "@/components/task/TaskList.vue";
import TaskStatsBlock from "@/components/task/TaskStatsBlock.vue";
import { useTasks } from "@/composables/useTasks"
import TaskFeed from "@/components/task/TaskFeed.vue";
import {useTaskFeed} from "@/composables/useTaskFeed.ts";

const {
  deletionTimers,
  currentFilter,
  filteredTasks,
  taskStats,
  feed,

  loadTasks,
  addTask,
  toggleTask,
  startDeletion,
  cancelDeletion,
  loadTaskFeed,
} = useTasks()

onMounted(() => {
  loadTasks()
  loadTaskFeed()
})
</script>
