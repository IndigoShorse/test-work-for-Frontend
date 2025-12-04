export interface FeedRecord {
  action: string
  title: string
  timestamp: Date
}

export type FeedAction =
  | "created"
  | "completed"
  | "uncompleted"
  | "deleted"
  | "cancel-delete"
