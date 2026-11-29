import { useState, type FormEvent } from 'react'

type TaskFormProps = { onAdd: (text: string) => void }

export function TaskForm({ onAdd }: TaskFormProps) {
  const [text, setText] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalizedText = text.trim()
    if (!normalizedText) return
    onAdd(normalizedText)
    setText('')
  }

  return (
    <form className="flex min-h-[54px] items-center gap-2 rounded-2xl border border-line bg-surface p-1.5 pl-4 shadow-[0_4px_18px_rgba(41,37,36,0.045)] transition focus-within:border-accent/45 focus-within:ring-4 focus-within:ring-accent/10" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-task">Nueva tarea</label>
      <input
        id="new-task"
        name="task"
        type="text"
        placeholder="Agregar una tarea"
        value={text}
        onChange={(event) => setText(event.target.value)}
        maxLength={120}
        autoComplete="off"
        className="min-w-0 flex-1 border-0 bg-transparent py-2 text-base leading-6 text-ink outline-none placeholder:text-ink-subtle focus:ring-0"
      />
      <button className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl bg-accent-strong px-3.5 text-[13px] font-semibold text-accent-contrast shadow-sm transition duration-150 hover:brightness-95 active:scale-95 disabled:pointer-events-none disabled:opacity-45" type="submit" disabled={!text.trim()}>
        <span className="text-lg font-normal leading-none" aria-hidden="true">+</span>
        <span>Agregar</span>
      </button>
    </form>
  )
}
