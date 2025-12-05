export interface ITask {
  updatedAt: Date
  id: number
  title: string
  completed: boolean
  createdAt: Date
  completedAt: Date | null
}

export interface DeletionTimer {
  timerId: number
  timeLeft: number
}
