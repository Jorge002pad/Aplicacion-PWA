import type { TaskFilter } from './FilterBar'

type EmptyStateProps = { filter: TaskFilter; hasTasks: boolean }

export function EmptyState({ filter, hasTasks }: EmptyStateProps) {
  const title = hasTasks && filter === 'active'
    ? 'Todo al día'
    : hasTasks && filter === 'completed'
      ? 'Aún sin completar'
      : 'Sin tareas por ahora'

  const description = hasTasks && filter === 'active'
    ? 'No tienes pendientes. Disfruta el espacio.'
    : hasTasks && filter === 'completed'
      ? 'Las tareas que completes aparecerán aquí.'
      : 'Agrega una tarea cuando quieras recordar algo.'

  return (
    <div className="flex min-h-52 flex-col items-center justify-center px-6 text-center">
      <span className="mb-3 grid size-11 place-items-center rounded-2xl bg-surface-muted text-accent" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" className="size-[21px]" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7.5 4.8h9a2 2 0 0 1 2 2v12.4H5.5V6.8a2 2 0 0 1 2-2Z" />
          <path d="M9 3.8v2m6-2v2M8.5 10h7m-7 4h5" />
        </svg>
      </span>
      <p className="mb-1 text-sm font-semibold tracking-tight text-ink">{title}</p>
      <p className="mb-0 max-w-xs text-xs leading-5 text-ink-muted">{description}</p>
    </div>
  )
}
