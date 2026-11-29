export interface Task {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

export interface TaskRepository {
  getAll(): Task[]
  add(text: string): Task[]
  toggle(taskId: string): Task[]
  remove(taskId: string): Task[]
  isAvailable(): boolean
}
