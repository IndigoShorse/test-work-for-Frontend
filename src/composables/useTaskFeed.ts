import {ref, watch} from "vue"
import type {FeedAction, IFeedRecord} from "@/types/feed.ts"

export function useTaskFeed() {
  const feed = ref<IFeedRecord[]>([])

  const addFeedRecord = (action: FeedAction, title: string) => {
    const shortTitle = title.length > 40 ? title.slice(0, 40) + "..." : title
    feed.value.unshift({
      action,
      title: shortTitle,
      timestamp: new Date(),
    })
  }

  const saveTaskFeed = (newFeed: IFeedRecord[]) => {
    localStorage.setItem("task-feed", JSON.stringify(newFeed))
  }

  const loadTaskFeed = () => {
    const raw: string | null = localStorage.getItem('task-feed')
    if (raw) {
      feed.value = JSON.parse(raw)
    }
  }

  watch(feed, (newFeed: IFeedRecord[]) => {
      saveTaskFeed(newFeed)
  }, {deep: true})

  return { feed, addFeedRecord, loadTaskFeed, saveTaskFeed }
}
