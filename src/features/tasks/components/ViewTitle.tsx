const spanishDate = new Intl.DateTimeFormat('es-MX', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})

export function ViewTitle() {
  return (
    <section aria-labelledby="view-title">
      <h1 id="view-title" className="text-[32px] font-semibold leading-tight tracking-tight text-ink sm:text-[36px]">Hoy</h1>
      <p className="mt-1 text-sm font-medium capitalize text-ink-muted">{spanishDate.format(new Date())}</p>
    </section>
  )
}
