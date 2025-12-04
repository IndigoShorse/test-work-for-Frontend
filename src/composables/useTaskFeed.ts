import {ref} from "vue"
import type {FeedAction, FeedRecord} from "@/types/feed.ts"

export function useTaskFeed() {
  const feed = ref<FeedRecord[]>([])

  const addFeedRecord = (action: FeedAction, title: string) => {
    const shortTitle = title.length > 40 ? title.slice(0, 40) + "..." : title
    console.log('feed record added', feed.value)
    feed.value.unshift({
      action,
      title: shortTitle,
      timestamp: new Date(),
    })
  }

  return { feed, addFeedRecord }
}
