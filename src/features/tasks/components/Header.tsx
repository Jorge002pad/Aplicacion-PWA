import { useEffect, useRef, useState } from 'react'
import type { ThemeAccent, ThemeMode } from '../../preferences/useThemePreferences'

type HeaderProps = {
  theme: ThemeMode
  accent: ThemeAccent
  onToggleTheme: () => void
  onAccentChange: (accent: ThemeAccent) => void
}

const accentOptions: { id: ThemeAccent; label: string; colorClass: string }[] = [
  { id: 'forest', label: 'Verde Bosque', colorClass: 'bg-swatch-forest' },
  { id: 'purple', label: 'Morado Índigo', colorClass: 'bg-swatch-purple' },
  { id: 'blue', label: 'Azul Cobalto', colorClass: 'bg-swatch-blue' },
  { id: 'amber', label: 'Ámbar', colorClass: 'bg-swatch-amber' },
]

export function Header({ theme, accent, onToggleTheme, onAccentChange }: HeaderProps) {
  const [isAccentOpen, setIsAccentOpen] = useState(false)
  const accentControlRef = useRef<HTMLDivElement>(null)
  const accentTriggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isAccentOpen) return

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !accentControlRef.current?.contains(event.target)) {
        setIsAccentOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsAccentOpen(false)
        accentTriggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isAccentOpen])

  return (
    <header className="flex min-h-10 items-center justify-between">
      <a className="inline-flex items-center gap-2.5 rounded-lg text-ink outline-offset-4" href={import.meta.env.BASE_URL} aria-label="Pendientes, inicio">
        <span className="grid size-8 place-items-center rounded-[11px] bg-accent text-accent-contrast shadow-sm shadow-accent/15" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" className="size-[18px]" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6.5 12.5 3.3 3.2 7.7-8" />
          </svg>
        </span>
        <span className="text-[15px] font-semibold tracking-tight">Pendientes</span>
      </a>

      <div className="flex items-center gap-1" ref={accentControlRef}>
        <button
          className="grid size-9 place-items-center rounded-full text-ink-muted transition hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? 'Activar modo nocturno' : 'Activar modo claro'}
          title={theme === 'light' ? 'Modo nocturno' : 'Modo claro'}
        >
          {theme === 'light' ? (
            <svg viewBox="0 0 24 24" fill="none" className="size-[18px]" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.2 15.3A8.4 8.4 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" className="size-[18px]" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3.5" />
              <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          )}
        </button>

        <div className="relative">
          <button
            ref={accentTriggerRef}
            className="grid size-9 place-items-center rounded-full text-ink-muted transition hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            type="button"
            onClick={() => setIsAccentOpen((open) => !open)}
            aria-label="Elegir color de acento"
            aria-haspopup="dialog"
            aria-expanded={isAccentOpen}
            aria-controls="accent-picker"
            title="Color de acento"
          >
            <span className="grid size-5 place-items-center rounded-full border border-line bg-surface">
              <span className={`size-3 rounded-full ${accentOptions.find((option) => option.id === accent)?.colorClass ?? 'bg-swatch-forest'}`} />
            </span>
          </button>

          {isAccentOpen && (
            <div id="accent-picker" className="absolute right-0 top-full z-30 mt-2 w-48 rounded-2xl border border-line bg-surface p-2 shadow-xl shadow-black/10" role="dialog" aria-label="Color de acento">
              <p className="px-2 pb-1 pt-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-muted">Color de acento</p>
              <div className="flex items-center justify-between gap-1 px-1 py-2" role="group" aria-label="Selecciona un acento">
                {accentOptions.map((option) => (
                  <button
                    key={option.id}
                    className={`grid size-9 place-items-center rounded-full transition hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${accent === option.id ? 'bg-surface-muted' : ''}`}
                    type="button"
                    aria-pressed={accent === option.id}
                    aria-label={option.label}
                    title={option.label}
                    onClick={() => {
                      onAccentChange(option.id)
                      setIsAccentOpen(false)
                      accentTriggerRef.current?.focus()
                    }}
                  >
                    <span className={`grid size-5 place-items-center rounded-full ${option.colorClass} ${accent === option.id ? 'ring-2 ring-offset-2 ring-offset-surface ring-ink/20' : ''}`} aria-hidden="true">
                      {accent === option.id && (
                          <svg viewBox="0 0 16 16" fill="none" className="size-3 text-accent-contrast" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m3.5 8.2 2.8 2.7 6.2-6" />
                        </svg>
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
