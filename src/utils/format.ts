export const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})

export function formatDate(date: Date | null): string {
  if (!date) return "—"
  return dateFormatter.format(new Date(date))
}

export function formatAction(action: string): string {
  switch (action) {
    case "created":
      return "Создана"
    case "completed":
      return "Завершена"
    case "uncompleted":
      return "Возобновлена"
    case "deleted":
      return "Удалена"
    case "cancel-delete":
      return "Удаление отменено"
    default:
      return action
  }
}
