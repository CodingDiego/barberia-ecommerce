import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type BarberProfile = {
  id: string;
  name: string;
  role: string;
  yearsOfExperience: number;
  bio: string;
  specialties: string[];
  favoriteServices: string[];
};

const barbers: BarberProfile[] = [
  {
    id: "lucia-fernandez",
    name: "Lucía Fernández",
    role: "Barbero master",
    yearsOfExperience: 8,
    bio: "Lucía se enfoca en siluetas limpias y modernas que crecen suaves entre visitas. Esperá calma, explicaciones claras y recomendaciones de productos honestas.",
    specialties: ["Skin fades", "Cortes con textura", "Rulos cortos", "Refinado de líneas"],
    favoriteServices: [
      "Corte firma y acabado",
      "Skin fade",
      "Refresco de textura entre cortes",
    ],
  },
  {
    id: "martin-rios",
    name: "Martín Ríos",
    role: "Especialista en barba",
    yearsOfExperience: 6,
    bio: "Martín trata cada barba como un proyecto a medida. Equilibra forma, densidad y crecimiento para que tus líneas se mantengan limpias más tiempo.",
    specialties: ["Forma de barba", "Afeitado con toalla caliente", "Detalle con navaja"],
    favoriteServices: [
      "Barba y toalla caliente",
      "Ritual afeitado clásico",
      "Pack grooming completo",
    ],
  },
  {
    id: "sofia-alvarez",
    name: "Sofía Álvarez",
    role: "Estilista y barbera",
    yearsOfExperience: 7,
    bio: "Sofía se especializa en ayudar a crecer el pelo o repensar el estilo. Trabaja con pelo largo, capas y rutinas de estilo en casa.",
    specialties: ["Pelo largo", "Capas", "Flequillo", "Rutinas de estilo"],
    favoriteServices: [
      "Pack grooming completo",
      "Corte firma y acabado",
      "Estilo listo para evento",
    ],
  },
] as const;

type PageProps = {
  params: {
    id: string;
  };
};

export async function generateMetadata(
  { params }: PageProps
): Promise<Metadata> {
  const barber = barbers.find((b) => b.id === params.id);
  if (!barber) {
    return {
      title: "Barbero no encontrado · Rosario Barbería",
    };
  }

  return {
    title: `${barber.name} · ${barber.role} · Rosario Barbería`,
    description: `Perfil, especialidades y servicios favoritos de ${barber.name} en Rosario Barbería.`,
  };
}

export default function BarberProfilePage({ params }: PageProps) {
  const barber = barbers.find((b) => b.id === params.id);

  if (!barber) {
    notFound();
  }

  return (
    <main className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-start">
          <section aria-label="Resumen del barbero" className="space-y-5">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background px-3 py-1 text-[11px] text-muted-foreground transition hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              En la silla en Rosario Barbería
            </button>
            <header className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Perfil del barbero
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
                {barber.name}
              </h1>
              <p className="text-sm text-muted-foreground md:text-base">
                {barber.role} · {barber.yearsOfExperience}+ años de experiencia
              </p>
            </header>
            <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
              {barber.bio}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-muted-foreground md:text-xs">
              {barber.specialties.map((specialty) => (
                <span
                  key={specialty}
                    className="rounded-full border border-border/80 bg-muted/40 px-3 py-1"
                >
                  {specialty}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/appointments"
                className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-black shadow-sm transition hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Reservar con {barber.name.split(" ")[0]}
              </Link>
              <Link
                href="/barbers"
                className="inline-flex items-center justify-center rounded-full border border-border/80 bg-background px-4 py-2 text-xs font-medium text-foreground transition hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Volver a barberos
              </Link>
            </div>
          </section>

          <aside
            aria-label="Horarios y servicios destacados"
            className="space-y-5 rounded-3xl border border-border/80 bg-muted/40 p-4 text-sm text-muted-foreground md:p-5"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Servicios destacados
              </p>
              <ul className="mt-2 space-y-1.5">
                {barber.favoriteServices.map((service) => (
                  <li
                    key={service}
                    className="flex items-center justify-between rounded-xl border border-border/80 bg-background/80 px-3 py-2 text-xs md:text-sm"
                  >
                    <span>{service}</span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Elegido del barbero
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border/80 bg-background/80 p-3 text-xs text-muted-foreground md:text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Vista previa de horarios
              </p>
              <p className="mt-2">
                La disponibilidad en vivo aparecerá aquí cuando conectemos el sistema de reservas. Por ahora, mencioná a este barbero al reservar y coordinamos manualmente.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

