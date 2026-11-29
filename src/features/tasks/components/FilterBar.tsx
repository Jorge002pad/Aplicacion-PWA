export type TaskFilter = 'all' | 'active' | 'completed'

type FilterBarProps = {
  filter: TaskFilter
  onChange: (filter: TaskFilter) => void
  pendingCount: number
}

const filters: { id: TaskFilter; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'active', label: 'Pendientes' },
  { id: 'completed', label: 'Completadas' },
]

export function FilterBar({ filter, onChange, pendingCount }: FilterBarProps) {
  return (
    <div className="flex min-h-9 items-center justify-between gap-2">
      <div className="inline-flex max-w-full items-center rounded-full bg-surface-muted p-1" role="group" aria-label="Filtrar tareas">
        {filters.map((option) => (
          <button key={option.id} type="button" aria-pressed={filter === option.id} onClick={() => onChange(option.id)} className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors sm:px-3.5 sm:text-xs ${filter === option.id ? 'bg-surface text-ink shadow-[0_1px_3px_rgba(28,25,23,0.08)]' : 'text-ink-muted hover:text-ink'}`}>
            {option.label}
          </button>
        ))}
      </div>
      <p className="shrink-0 text-xs font-medium tabular-nums text-ink-muted" aria-live="polite">
        {pendingCount} {pendingCount === 1 ? 'pendiente' : 'pendientes'}
      </p>
    </div>
  )
}
