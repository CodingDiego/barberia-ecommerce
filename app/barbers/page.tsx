import Link from "next/link";
import { PageShell } from "../_components/page-shell";

type Barber = {
  id: string;
  name: string;
  role: string;
  specialties: string[];
  yearsOfExperience: number;
  shortBio: string;
};

const barbers: Barber[] = [
  {
    id: "lucia-fernandez",
    name: "Lucía Fernández",
    role: "Barbero master",
    specialties: ["Skin fades", "Cortes con textura", "Rulos cortos"],
    yearsOfExperience: 8,
    shortBio:
      "Degradados precisos y acabados con textura; especialista en rulos cortos.",
  },
  {
    id: "martin-rios",
    name: "Martín Ríos",
    role: "Especialista en barba",
    specialties: ["Forma de barba", "Afeitado con toalla caliente", "Líneas"],
    yearsOfExperience: 6,
    shortBio:
      "Barba, afeitado y líneas limpias con ojo para la simetría y el confort.",
  },
  {
    id: "sofia-alvarez",
    name: "Sofía Álvarez",
    role: "Estilista y barbera",
    specialties: ["Pelo largo", "Degradado", "Rutinas de estilo"],
    yearsOfExperience: 7,
    shortBio:
      "Une barbería y estilismo para quien está dejando crecer o cambiando el corte.",
  },
] as const;

export default function BarbersPage() {
  return (
    <PageShell
      eyebrow="Equipo"
      title="Conocé a los barberos"
      description="Cada barbero tiene su foco: skin fades, pelo largo o ritual de barba. Elegí el que mejor vaya con tu estilo."
    >
      <section
        aria-label="Listado de barberos"
        className="grid gap-4 md:grid-cols-3 md:gap-5"
      >
        {barbers.map((barber) => (
          <article
            key={barber.id}
            className="flex flex-col rounded-3xl border border-border/80 bg-[color:var(--surface-elevated)] p-4 text-sm text-muted-foreground md:p-5"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-muted text-xs font-medium text-foreground">
                {barber.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <div>
                <h2 className="text-sm font-semibold text-foreground md:text-base">
                  {barber.name}
                </h2>
                <p className="text-xs text-muted-foreground">{barber.role}</p>
              </div>
            </div>
            <p>{barber.shortBio}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-muted-foreground">
              {barber.specialties.map((specialty) => (
                <li
                  key={specialty}
                  className="rounded-full border border-border/80 bg-muted/40 px-2 py-0.5"
                >
                  {specialty}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] text-muted-foreground">
              {barber.yearsOfExperience}+ años en la silla
            </p>
            <div className="mt-4 flex-1" />
            <Link
              href={`/barbers/${barber.id}`}
              className="mt-3 inline-flex items-center justify-center rounded-full border border-border/80 bg-background px-4 py-2 text-xs font-medium text-foreground transition hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Ver perfil
            </Link>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

