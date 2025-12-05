<template>
  <v-list-item>
    <template #prepend>
      <v-icon
        :color="color"
        size="20"
        class="mr-2"
      >
        {{ icon }}
      </v-icon>
    </template>

    <v-list-item-title>
      {{ action }}: "{{ title }}"
    </v-list-item-title>

    <v-list-item-subtitle>
      {{ date }}
    </v-list-item-subtitle>
  </v-list-item>
</template>

<script setup lang="ts">
import { computed } from "vue"
import { formatAction, formatDate } from "@/utils/format"
import type { IFeedRecord } from "@/types/feed.ts"

const props = defineProps<IFeedRecord>()

const iconMap: Record<IFeedRecord["action"], string> = {
  created: "mdi-plus-circle-outline",
  completed: "mdi-check-circle-outline",
  uncompleted: "mdi-restore",
  deleted: "mdi-trash-can-outline",
  "cancel-delete": "mdi-cancel",
}

const colorMap: Record<IFeedRecord["action"], string> = {
  created: "primary",
  completed: "green",
  uncompleted: "orange",
  deleted: "red",
  "cancel-delete": "grey",
}

const icon = computed(() => iconMap[props.action])
const color = computed(() => colorMap[props.action])

const action = computed(() => formatAction(props.action))
const date = computed(() => formatDate(props.timestamp))
</script>
