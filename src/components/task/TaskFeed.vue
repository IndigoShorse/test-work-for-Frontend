<template>
  <v-card class="mt-6">
    <v-card-title>Лента изменений</v-card-title>

    <v-card-text>
      <div v-if="feed.length === 0">
        <i>Нет событий</i>
      </div>

      <v-list v-else density="compact">
        <TaskFeedItem
          v-for="(item, index) in feed"
          :key="index"
          v-bind="item"
        />
      </v-list>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import type { IFeedRecord } from "@/types/feed.ts"
import TaskFeedItem from "@/components/task/TaskFeedItem.vue";

defineProps<{
  feed: IFeedRecord[]
}>()
</script>
