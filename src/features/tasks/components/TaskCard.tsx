import type { Task } from '../domain/task'

type TaskCardProps = {
  task: Task
  onToggle: (taskId: string) => void
  onDelete: (taskId: string) => void
}

export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  return (
    <li className="group flex min-h-[58px] items-center gap-3 rounded-2xl border border-line bg-surface px-3.5 py-2.5 transition-colors hover:border-control/80 sm:px-4">
      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
        <input className="peer sr-only" type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
        <span className="grid size-[19px] shrink-0 place-items-center rounded-full border-[1.5px] border-control text-transparent transition duration-200 peer-focus-visible:ring-4 peer-focus-visible:ring-accent/15 peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-contrast" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" className="size-3" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3.5 8.2 2.8 2.7 6.2-6" />
          </svg>
        </span>
        <span className={`min-w-0 break-words text-[14px] leading-5 transition-all duration-200 ${task.completed ? 'text-completed line-through decoration-control' : 'text-ink'}`}>
          {task.text}
        </span>
      </label>
      <button className="grid size-9 shrink-0 place-items-center rounded-xl text-ink-subtle opacity-65 transition hover:bg-danger-soft hover:text-danger focus-visible:bg-danger-soft focus-visible:text-danger focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100" type="button" aria-label={`Eliminar ${task.text}`} onClick={() => onDelete(task.id)}>
        <svg viewBox="0 0 20 20" fill="none" className="size-[17px]" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 6h11M8 6V4.5h4V6m-6.5 0 .7 9.5h7.6l.7-9.5M8.5 9v4m3-4v4" />
        </svg>
      </button>
    </li>
  )
}
