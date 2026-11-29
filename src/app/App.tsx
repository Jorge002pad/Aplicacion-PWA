import { useEffect, useMemo, useState } from 'react'
import type { Task, TaskRepository } from '../features/tasks/domain/task'
import { EmptyState } from '../features/tasks/components/EmptyState'
import { FilterBar, type TaskFilter } from '../features/tasks/components/FilterBar'
import { Header } from '../features/tasks/components/Header'
import { TaskCard } from '../features/tasks/components/TaskCard'
import { TaskForm } from '../features/tasks/components/TaskForm'
import { ViewTitle } from '../features/tasks/components/ViewTitle'

type AppProps = { taskRepository: TaskRepository }

export default function App({ taskRepository }: AppProps) {
  const [tasks, setTasks] = useState<Task[]>(() => taskRepository.getAll())
  const [filter, setFilter] = useState<TaskFilter>('all')
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    setStorageError(!taskRepository.isAvailable())
  }, [taskRepository])

  const pendingCount = tasks.filter((task) => !task.completed).length
  const visibleTasks = useMemo(() => tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  }), [filter, tasks])

  function addTask(text: string) {
    setTasks(taskRepository.add(text))
    setStorageError(!taskRepository.isAvailable())
  }

  function toggleTask(taskId: string) {
    setTasks(taskRepository.toggle(taskId))
    setStorageError(!taskRepository.isAvailable())
  }

  function deleteTask(taskId: string) {
    setTasks(taskRepository.remove(taskId))
    setStorageError(!taskRepository.isAvailable())
  }

  return (
    <div className="mx-auto flex h-[100dvh] max-w-2xl flex-col overflow-hidden bg-cream px-4 pt-[max(env(safe-area-inset-top),1rem)] pb-[max(env(safe-area-inset-bottom),1rem)] text-charcoal [padding-left:max(env(safe-area-inset-left),1rem)] [padding-right:max(env(safe-area-inset-right),1rem)] sm:px-6">
      <div className="flex shrink-0 flex-col gap-7 pt-2 sm:gap-8 sm:pt-3">
        <Header />
        <ViewTitle />
        <TaskForm onAdd={addTask} />
        <FilterBar filter={filter} onChange={setFilter} pendingCount={pendingCount} />
      </div>

      <main className="mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain pb-1 [scrollbar-color:#d6d3d1_transparent] [scrollbar-width:thin]">
        {storageError && (
          <p className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900" role="status">
            El almacenamiento local no está disponible. Los cambios podrían no conservarse.
          </p>
        )}

        {visibleTasks.length === 0 ? (
          <EmptyState filter={filter} hasTasks={tasks.length > 0} />
        ) : (
          <ul className="flex flex-col gap-2" aria-label="Tareas">
            {visibleTasks.map((task) => (
              <TaskCard key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
