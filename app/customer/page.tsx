import { PageShell } from "../_components/page-shell";

const mockAppointments = [
  {
    id: "1",
    service: "Corte firma y acabado",
    barber: "Lucía Fernández",
    date: "12 Mar 2026",
    time: "17:30",
    status: "Completado",
  },
  {
    id: "2",
    service: "Barba y toalla caliente",
    barber: "Martín Ríos",
    date: "02 Feb 2026",
    time: "18:00",
    status: "Completado",
  },
] as const;

const mockFavorites = [
  {
    type: "Servicio",
    name: "Pack grooming completo",
    note: "Ideal antes de eventos o viajes.",
  },
  {
    type: "Producto",
    name: "Arcilla mate · fijación fuerte",
    note: "Mantiene el volumen sin brillo.",
  },
] as const;

export default function CustomerPage() {
  return (
    <PageShell
      eyebrow="Cliente"
      title="Tu silla, tu historia."
      description="Un resumen de tus visitas y favoritos guardados. Los datos son de prueba hasta conectar cuentas reales."
    >
      <section className="grid gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section
          aria-label="Turnos anteriores"
          className="rounded-3xl border border-border/80 bg-[color:var(--surface-elevated)] p-4 text-sm text-muted-foreground md:p-5"
        >
          <header className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-foreground md:text-lg">
                Turnos anteriores
              </h2>
              <p className="text-xs text-muted-foreground">
                Historial de visitas de prueba para ver cómo quedará esta sección.
              </p>
            </div>
          </header>
          <ul className="mt-3 space-y-2.5">
            {mockAppointments.map((appointment) => (
              <li
                key={appointment.id}
                className="flex flex-col gap-1 rounded-xl border border-border/80 bg-background px-3 py-2.5 text-xs md:flex-row md:items-center md:justify-between md:text-sm"
              >
                <div>
                  <p className="font-medium text-foreground">
                    {appointment.service}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Con {appointment.barber}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>
                    {appointment.date} · {appointment.time}
                  </span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-[11px]">
                    {appointment.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className="space-y-4">
          <section
            aria-label="Favoritos"
            className="rounded-2xl border border-border bg-background/80 p-4 text-sm text-muted-foreground md:p-5"
          >
            <h2 className="text-base font-semibold text-foreground md:text-lg">
              Favoritos
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Servicios y productos que querés volver a ver.
            </p>
            <ul className="mt-3 space-y-2.5">
              {mockFavorites.map((favorite) => (
                <li
                  key={favorite.name}
                  className="rounded-xl border border-border bg-muted/40 px-3 py-2 text-xs md:text-sm"
                >
                  <p className="font-medium text-foreground">
                    {favorite.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {favorite.type} · {favorite.note}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-label="Datos de la cuenta"
              className="rounded-2xl border border-border/80 bg-muted/40 p-4 text-sm text-muted-foreground md:p-5"
          >
            <h2 className="text-base font-semibold text-foreground md:text-lg">
              Datos de la cuenta
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Vista previa del tipo de información que aparecerá aquí.
            </p>
            <dl className="mt-3 space-y-1.5 text-xs md:text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Nombre</dt>
                <dd className="text-foreground">Juan Pérez</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Email</dt>
                <dd className="text-foreground">you@example.com</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Barbero preferido</dt>
                <dd className="text-foreground">Sin preferencia</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Notas</dt>
                <dd className="max-w-[220px] text-right">
                  Cuando esté conectado, guardaremos preferencias como longitudes de peine y productos aquí.
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </section>
    </PageShell>
  );
}

