import { PageShell } from "../_components/page-shell";

const services = [
  "Corte firma y acabado",
  "Barba y toalla caliente",
  "Pack grooming completo",
  "Corte máquina",
] as const;

export default function AppointmentsPage() {
  return (
    <PageShell
      eyebrow="Reservas"
      title="Reservar turno"
      description="Reservá tu lugar en Rosario Barbería. La reserva online está por llegar—completá tus datos y lo conectamos pronto."
    >
      <form
        className="grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
        aria-label="Formulario de reserva"
      >
        <section className="animate-fade-in-up space-y-5 rounded-3xl border border-border/80 bg-[color:var(--surface-elevated)] p-4 text-sm text-muted-foreground md:p-5">
          <h2 className="text-base font-semibold text-foreground md:text-lg">
            Datos del cliente
          </h2>
          <div className="space-y-3 text-sm">
            <div className="space-y-1.5">
              <label
                htmlFor="name"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
              >
                Nombre completo
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
                placeholder="Juan Pérez"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="contact"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
              >
                Contacto (teléfono o email)
              </label>
              <input
                id="contact"
                name="contact"
                type="text"
                className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
                placeholder="+54… o tu@ejemplo.com"
              />
            </div>
          </div>

          <h2 className="pt-1 text-base font-semibold text-foreground md:text-lg">
            Servicio
          </h2>
          <div className="space-y-3 text-sm">
            <div className="space-y-1.5">
              <label
                htmlFor="service"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
              >
                Elegir servicio
              </label>
              <select
                id="service"
                name="service"
                className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
                defaultValue=""
              >
                <option value="" disabled>
                  Seleccionar servicio
                </option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="barber"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
              >
                Barbero preferido (opcional)
              </label>
              <input
                id="barber"
                name="barber"
                type="text"
                className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
                placeholder="Cualquiera o un nombre en particular"
              />
            </div>
          </div>
        </section>

        <section className="animate-fade-in-up animate-delay-100 space-y-5 rounded-3xl border border-border/80 bg-[color:var(--surface-elevated)] p-4 text-sm text-muted-foreground md:p-5">
          <h2 className="text-base font-semibold text-foreground md:text-lg">
            Fecha y hora
          </h2>
          <div className="grid gap-3 text-sm md:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="date"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
              >
                Fecha preferida
              </label>
              <input
                id="date"
                name="date"
                type="date"
                className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="time"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
              >
                Hora preferida
              </label>
              <input
                id="time"
                name="time"
                type="time"
                className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-sm">
            <label
              htmlFor="notes"
              className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
            >
              Notas para tu barbero
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
              placeholder="Contanos sobre tu pelo, barba o algo que debamos saber."
            />
          </div>

          <div className="space-y-2 text-sm">
            <button
              type="button"
              disabled
              className="inline-flex w-full items-center justify-center rounded-full bg-muted px-6 py-2.5 text-sm font-medium text-muted-foreground opacity-80"
            >
              Reserva online próximamente
            </button>
            <p className="text-xs text-muted-foreground">
              Este formulario es solo una vista previa. La reserva se habilitará cuando conectemos el sistema de turnos.
            </p>
          </div>
        </section>
      </form>
    </PageShell>
  );
}

