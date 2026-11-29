import type { Task, TaskRepository } from '../domain/task'

const STORAGE_KEY = 'pendientes.tasks.v1'

function parseTask(value: unknown): Task | null {
  if (typeof value !== 'object' || value === null) return null
  const candidate = value as Record<string, unknown>
  const text = typeof candidate.text === 'string'
    ? candidate.text
    : typeof candidate.title === 'string'
      ? candidate.title
      : null

  if (typeof candidate.id !== 'string' || text === null || typeof candidate.completed !== 'boolean') return null

  return {
    id: candidate.id,
    text,
    completed: candidate.completed,
    createdAt: typeof candidate.createdAt === 'string' ? candidate.createdAt : new Date().toISOString(),
  }
}

export class LocalTaskRepository implements TaskRepository {
  private available = true

  getAll(): Task[] {
    try {
      const rawValue = window.localStorage.getItem(STORAGE_KEY)
      if (!rawValue) return []

      const parsed: unknown = JSON.parse(rawValue)
      if (!Array.isArray(parsed)) return []

      const tasks = parsed.map(parseTask).filter((task): task is Task => task !== null)
      const serialized = JSON.stringify(tasks)
      if (serialized !== JSON.stringify(parsed)) window.localStorage.setItem(STORAGE_KEY, serialized)
      return tasks
    } catch {
      this.available = false
      return []
    }
  }

  add(text: string): Task[] {
    const task: Task = {
      id: crypto.randomUUID(),
      text: text.trim().slice(0, 120),
      completed: false,
      createdAt: new Date().toISOString(),
    }

    return this.save([task, ...this.getAll()])
  }

  toggle(taskId: string): Task[] {
    return this.save(this.getAll().map((task) => (
      task.id === taskId ? { ...task, completed: !task.completed } : task
    )))
  }

  remove(taskId: string): Task[] {
    return this.save(this.getAll().filter((task) => task.id !== taskId))
  }

  isAvailable(): boolean {
    return this.available
  }

  private save(tasks: Task[]): Task[] {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
      this.available = true
    } catch {
      this.available = false
    }

    return tasks
  }
}
