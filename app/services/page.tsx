import { PageShell } from "../_components/page-shell";

type Service = {
  name: string;
  description: string;
  price: string;
};

type ServiceCategory = {
  id: string;
  label: string;
  summary: string;
  services: Service[];
};

const serviceCategories: ServiceCategory[] = [
  {
    id: "haircuts",
    label: "Cortes",
    summary: "Cortes de precisión a tu estilo, desde tapers clásicos hasta degradados modernos.",
    services: [
      {
        name: "Corte firma y acabado",
        description: "Consulta, corte, lavado y acabado con estilo.",
        price: "$28",
      },
      {
        name: "Skin fade",
        description: "Degradado de alto contraste con trabajo de líneas.",
        price: "$30",
      },
      {
        name: "Corte máquina",
        description: "Corte parejo con máquina y arreglo final.",
        price: "$18",
      },
    ],
  },
  {
    id: "beard",
    label: "Barba y afeitado",
    summary: "Forma, suavidad y definición. Toallas calientes incluidas.",
    services: [
      {
        name: "Barba y toalla caliente",
        description: "Líneas, forma y acabado con aceite nutritivo.",
        price: "$18",
      },
      {
        name: "Ritual afeitado clásico",
        description: "Toallas calientes, afeitado con navaja y acabado suave.",
        price: "$24",
      },
    ],
  },
  {
    id: "packages",
    label: "Packs de grooming",
    summary: "Combiná tus favoritos y salí listo.",
    services: [
      {
        name: "Pack grooming completo",
        description: "Corte, barba y lavado con consulta de estilo.",
        price: "$52",
      },
      {
        name: "Listo para el evento",
        description: "Corte, barba y estilo para tu ocasión.",
        price: "$58",
      },
    ],
  },
] as const;

export default function ServicesPage() {
  return (
    <PageShell
      eyebrow="Servicios"
      title="Cortes, barba y grooming para Rosario."
      description="Conocé los servicios que ofrecemos. Los precios son orientativos y pueden ajustarse."
    >
      <div className="space-y-8">
        {serviceCategories.map((category) => (
          <section
            key={category.id}
            aria-labelledby={`category-${category.id}`}
            className="animate-fade-in-up rounded-3xl border border-border/80 bg-[color:var(--surface-elevated)] p-4 md:p-5 lg:p-6"
          >
            <header className="flex flex-col gap-2 border-b border-border/70 pb-4 md:flex-row md:items-baseline md:justify-between">
              <div>
                <h2
                  id={`category-${category.id}`}
                  className="text-base font-semibold text-foreground md:text-lg"
                >
                  {category.label}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground md:text-sm">
                  {category.summary}
                </p>
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Desde{" "}
                <span className="text-foreground">
                  {category.services[0]?.price ?? "$—"}
                </span>
              </p>
            </header>
            <ul className="mt-4 space-y-3">
              {category.services.map((service) => (
                <li
                  key={service.name}
                  className="flex flex-col gap-1 rounded-2xl border border-border/70 bg-background/80 px-3 py-3 text-sm transition-colors hover:bg-[rgba(217,164,65,0.06)] md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="font-medium text-foreground">{service.name}</p>
                    <p className="text-xs text-muted-foreground md:text-sm">
                      {service.description}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-accent md:text-base">
                    {service.price}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageShell>
  );
}

