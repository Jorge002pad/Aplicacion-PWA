export function Header() {
  return (
    <header className="flex min-h-10 items-center justify-between">
      <a className="inline-flex items-center gap-2.5 rounded-lg text-charcoal outline-offset-4" href={import.meta.env.BASE_URL} aria-label="Pendientes, inicio">
        <span className="grid size-8 place-items-center rounded-[11px] bg-forest text-white shadow-sm shadow-forest/15" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" className="size-[18px]" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6.5 12.5 3.3 3.2 7.7-8" />
          </svg>
        </span>
        <span className="text-[15px] font-semibold tracking-tight">Pendientes</span>
      </a>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200/80 bg-white/70 px-2.5 py-1.5 text-[11px] font-medium text-stone" role="status">
        <span className="relative flex size-1.5" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-forest/30 motion-reduce:animate-none" />
          <span className="relative inline-flex size-1.5 rounded-full bg-forest/75" />
        </span>
        Guardado local <span className="text-stone-300">·</span> Offline
      </span>
    </header>
  )
}
