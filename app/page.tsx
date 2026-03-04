import Link from "next/link";

const featuredServices = [
  {
    name: "Corte firma y acabado",
    duration: "45 min",
    price: "$28",
  },
  {
    name: "Barba y toalla caliente",
    duration: "30 min",
    price: "$18",
  },
  {
    name: "Pack grooming completo",
    duration: "75 min",
    price: "$52",
  },
] as const;

export default function HomePage() {
  return (
    <main className="bg-background">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 md:px-6 md:pb-16 md:pt-14 lg:px-8">
        <section className="grid gap-10 rounded-3xl border border-border/80 bg-[radial-gradient(circle_at_top,_rgba(217,164,65,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(5,8,22,0.9),_#05040A)] p-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center md:p-7 lg:p-8">
          <div className="space-y-6 md:space-y-7">
            <p className="animate-fade-in-up text-[11px] font-semibold uppercase tracking-[0.24em] text-accent/80 md:text-xs">
              Barbería moderna · Rosario
            </p>
            <h1 className="animate-fade-in-up animate-delay-100 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              Degradados impecables, barbas al detalle y grooming que podés llevar a casa.
            </h1>
            <p className="animate-fade-in-up animate-delay-200 max-w-xl text-sm text-muted-foreground md:text-base">
              Rosario Barbería combina cortes de estudio con una selección de productos de grooming. Reservá tu silla, recargá tus favoritos y salí listo como en la foto de después.
            </p>
            <div className="animate-fade-in-up animate-delay-300 flex flex-wrap gap-3">
              <Link
                href="/appointments"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-black shadow-sm transition hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Reservar turno
              </Link>
              <Link
                href="#shop"
                className="inline-flex items-center justify-center rounded-full border border-border/80 bg-background/60 px-6 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Ver productos
              </Link>
            </div>
            <div className="animate-fade-in-up animate-delay-400 mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground md:text-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/70 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Atendemos sin turno · preferimos reserva
              </span>
              <span>Mar–Sáb · 10:00 – 20:00 · Microcentro</span>
            </div>
          </div>
          <div className="animate-fade-in-up animate-delay-200 relative overflow-hidden rounded-3xl border border-border/80 bg-[radial-gradient(circle_at_top,_rgba(217,164,65,0.22),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(5,8,22,0.92),_#05040A)] px-5 py-6 text-foreground shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(245,238,227,0.08),_transparent_55%)]" />
            <div className="pointer-events-none absolute inset-y-5 left-0 w-px bg-gradient-to-b from-accent/10 via-accent/70 to-accent/10" />
            <div className="relative space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground md:text-xs">
                Hoy en la silla
              </p>
              <ul className="space-y-3 text-sm">
                {featuredServices.map((service) => (
                  <li
                    key={service.name}
                    className="flex items-center justify-between rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)]/90 px-3 py-3"
                  >
                    <div>
                      <p className="font-medium text-foreground">
                        {service.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {service.duration}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-accent">
                      {service.price}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground">
                Reserva online próximamente. Por ahora, reservá por teléfono o acercate.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12 border-y border-border/70 bg-[linear-gradient(to_right,#050816,#05040A)] py-7 md:mt-16 md:py-8">
          <div className="mx-auto max-w-6xl space-y-4 px-0 md:flex md:items-center md:justify-between md:space-y-0">
            <div className="space-y-1">
              <p className="animate-fade-in-up text-[11px] font-semibold uppercase tracking-[0.24em] text-accent/80 md:text-xs">
                Por qué Rosario Barbería
              </p>
              <p className="text-sm text-muted-foreground md:text-base">
                Tres sillas, una promesa: cortes precisos, consejos honestos y productos que usamos de verdad.
              </p>
            </div>
            <div className="mt-3 grid gap-3 text-xs text-muted-foreground md:mt-0 md:grid-cols-3 md:text-sm">
              <div className="rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] p-3 md:p-4">
                <p className="font-medium text-foreground">Degradados de estudio</p>
                <p>Desde tapers clásicos hasta skin fades a tu medida.</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] p-3 md:p-4">
                <p className="font-medium text-foreground">
                  Ritual de barba
                </p>
                <p>Toallas calientes, líneas limpias y rutinas que podés repetir.</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] p-3 md:p-4">
                <p className="font-medium text-foreground">
                  Estante de grooming curado
                </p>
                <p>Solo productos probados en la barbería, listos para llevar.</p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="shop"
          className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center"
        >
          <div className="space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent/80 md:text-xs">
              Grooming en frasco
            </p>
            <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
              Armá tu estante con lo esencial de barbería.
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Desde arcillas mate hasta aceites para barba, nuestras estanterías priorizan fórmulas limpias que rinden con el calor y la humedad de Rosario. La tienda online llega pronto; mientras tanto, explorá el stock después de tu próximo corte.
            </p>
            <div className="grid gap-3 text-sm text-muted-foreground md:grid-cols-3">
              <div className="rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] p-3 md:p-4">
                <p className="font-medium text-foreground">Arcillas mate</p>
                <p className="text-xs">Acabados con textura y tacto.</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] p-3 md:p-4">
                <p className="font-medium text-foreground">Aceites para barba</p>
                <p className="text-xs">Mezcla de argán y jojoba.</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] p-3 md:p-4">
                <p className="font-medium text-foreground">After shave</p>
                <p className="text-xs">Acabados suaves sin ardor.</p>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-border/80 bg-[radial-gradient(circle_at_top,_rgba(217,164,65,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(5,8,22,0.9),_#05040A)] p-5 text-sm text-muted-foreground shadow-[0_22px_60px_rgba(0,0,0,0.85)] md:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent md:text-xs">
              Próximamente
            </p>
            <p className="mt-3 text-base font-medium text-foreground">
              Tienda online y suscripciones
            </p>
            <p className="mt-2">
              Pronto vas a poder pedir tus productos de siempre, regalar cortes y suscribirte a recargas desde la web.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              ¿Querés estar primero? Pedile a tu barbero que te sume a la lista de acceso anticipado en tu próxima visita.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
