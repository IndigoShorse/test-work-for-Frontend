import {computed, ref, watch} from "vue"
import type { ITask, DeletionTimer } from "@/types/task"
import {useTaskFeed} from "@/composables/useTaskFeed.ts";

export function useTasks() {

  const tasks = ref<ITask[]>([])
  const deletionTimers = ref<Record<number, DeletionTimer>>({})
  const currentFilter = ref<'all' | 'active' | 'completed'>('all')

  const {feed, addFeedRecord, loadTaskFeed} = useTaskFeed()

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
    const raw: string | null = localStorage.getItem('task-list')
    if (raw) {
      tasks.value = JSON.parse(raw)
    } else {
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
    addFeedRecord("created", newTask.title)
  }

  const toggleTask = (id: number) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.completed = !task.completed
      task.updatedAt = new Date()
      task.completedAt = task.completed ? new Date() : null

      addFeedRecord(task.completed ? "completed" : "uncompleted", task.title)
    }
  }

  const startDeletion = (id: number) => {

    const timerId = window.setInterval(() => {
      if (deletionTimers.value[id]) {
        deletionTimers.value[id].timeLeft--

        if (deletionTimers.value[id].timeLeft <= 0) {
          const taskToDelete = tasks.value.find(task => task.id === id)
          if (taskToDelete) {
            addFeedRecord("deleted", taskToDelete.title)
          }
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

      const task = tasks.value.find(t => t.id === id)
      if (task) {
        addFeedRecord("cancel-delete", task.title)
      }
    }
  }

  const saveTasks = (tasks: ITask[]) => {
    localStorage.setItem("task-list", JSON.stringify(tasks))
  }

  watch(tasks, (newTasks: ITask[]) => {
    saveTasks(newTasks)
  }, {deep: true})

  return {
    tasks,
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
    loadTaskFeed
  }
}
