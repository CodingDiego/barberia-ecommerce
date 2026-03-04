import Link from "next/link";
import { PageShell } from "../_components/page-shell";

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="Nosotros"
      title="Una barbería de barrio con nivel de estudio."
      description="Rosario Barbería está pensada para quien cuida los detalles: el degradado, el peso del peine, el aroma de la toalla caliente."
    >
      <section className="space-y-3 rounded-3xl border border-border/80 bg-[color:var(--surface-elevated)] p-4 text-sm text-muted-foreground md:p-5 md:text-base md:border-l-4 md:[border-left-color:rgba(217,164,65,0.7)]">
        <h2 className="text-base font-semibold text-foreground md:text-lg">
          Nuestra historia
        </h2>
        <p>
          Arrancamos con tres sillas, una playlist y una idea clara: que cada corte se sienta como el que reservás antes de algo importante. Rosario tiene muchas barberías; la nuestra prioriza oficio, calma y constancia.
        </p>
        <p>
          Eso implica tomarnos el tiempo para entender cómo vivís tu pelo y barba, no solo cómo se ven en el espejo. Combinamos técnica clásica con herramientas modernas para que tu estilo aguante desde la humedad del río hasta la madrugada.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-border/80 bg-background/80 p-4 text-sm text-muted-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Detalle
          </p>
          <p className="mt-2 font-medium text-foreground">
            Nos obsesiona el acabado.
          </p>
          <p className="mt-1">
            Transiciones limpias, esquinas suaves y líneas que crecen bien son innegociables.
          </p>
        </div>
        <div className="rounded-2xl border border-border/80 bg-background/80 p-4 text-sm text-muted-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Ambiente
          </p>
          <p className="mt-2 font-medium text-foreground">
            Calma, no caos.
          </p>
          <p className="mt-1">
            Menos sillas, más foco. Conversación suficiente para sentirte cómodo, nunca apurado.
          </p>
        </div>
        <div className="rounded-2xl border border-border/80 bg-background/80 p-4 text-sm text-muted-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Producto
          </p>
          <p className="mt-2 font-medium text-foreground">
            Solo lo que creemos.
          </p>
          <p className="mt-1">
            Probamos cada arcilla, aceite y tónico en la silla antes de que llegue al estante.
          </p>
        </div>
      </section>

      <section className="space-y-3 rounded-3xl border border-border/80 bg-muted/40 p-4 text-sm text-muted-foreground md:p-5 md:text-base">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-base font-semibold text-foreground md:text-lg">
              El equipo
            </h2>
            <p className="mt-1">
              Un equipo chico de barberos con distintas especialidades—degradados, pelo largo, barba—pero el mismo nivel de oficio.
            </p>
          </div>
          <Link
            href="/barbers"
            className="inline-flex items-center justify-center rounded-full border border-border/80 bg-background px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Conocer a los barberos
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          Perfiles y horarios por barbero próximamente en cada página.
        </p>
      </section>

      <section className="flex flex-col items-start gap-3 rounded-3xl border border-border/80 bg-[linear-gradient(135deg,#3B1417,#050816)] p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div>
          <h2 className="text-base font-semibold text-foreground md:text-lg">
            ¿Listo para tu próximo corte?
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Elegí servicio, elegí horario y nosotros nos encargamos del resto.
          </p>
        </div>
        <Link
          href="/appointments"
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-black shadow-sm transition hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Reservar turno
        </Link>
      </section>
    </PageShell>
  );
}

