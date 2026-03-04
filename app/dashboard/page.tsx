import { PageShell } from "../_components/page-shell";

const dashboardSections = [
  {
    id: "appointments",
    label: "Turnos",
    description:
      "Revisar reservas, gestionar horarios y confirmar datos de clientes.",
    status: "La integración con el agendador se conectará aquí.",
  },
  {
    id: "services",
    label: "Servicios",
    description:
      "Ajustar precios, descripciones y qué servicios se muestran en la web.",
    status: "Conexión futura al catálogo de servicios.",
  },
  {
    id: "products",
    label: "Productos",
    description:
      "Gestionar los productos de grooming del local y la tienda online.",
    status: "Ecommerce e inventario próximamente.",
  },
  {
    id: "settings",
    label: "Configuración",
    description:
      "Horarios del local, notificaciones y acceso del personal.",
    status: "Los controles de admin estarán aquí.",
  },
] as const;

export default function DashboardPage() {
  return (
    <PageShell
      eyebrow="Admin"
      title="Panel de control"
      description="Herramientas internas para el equipo de Rosario Barbería. Las rutas son públicas por ahora; el control de acceso se agregará con la autenticación."
    >
      <div className="grid gap-6 md:grid-cols-[220px,1fr]">
        <aside className="space-y-4 rounded-3xl border border-border/80 bg-muted/40 p-3 text-sm text-muted-foreground md:p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Secciones
          </p>
          <ul className="space-y-1.5">
            {dashboardSections.map((section, index) => (
              <li key={section.id}>
                <div
                  className={`flex items-center justify-between rounded-full px-3.5 py-2 text-xs md:text-sm ${
                    index === 0
                      ? "bg-accent text-black shadow-sm"
                      : "text-muted-foreground hover:bg-background/70"
                  }`}
                >
                  <span>{section.label}</span>
                  {index === 0 ? (
                    <span className="text-[10px] uppercase tracking-[0.16em]">
                      Por defecto
                    </span>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <section aria-label="Resumen del panel de administración" className="space-y-5">
          <div className="rounded-3xl border border-border/80 bg-[color:var(--surface-elevated)] p-4 text-sm text-muted-foreground md:p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Resumen
            </p>
            <p className="mt-2 text-sm text-foreground md:text-base">
              Este panel será el lugar para gestionar el día a día: turnos, servicios, productos y configuración del local.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Por ahora estas tarjetas son placeholders para guiar la implementación futura.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {dashboardSections.map((section) => (
              <article
                key={section.id}
                className="flex flex-col justify-between rounded-3xl border border-border/80 bg-background/80 p-4 text-sm text-muted-foreground md:p-5"
              >
                <div>
                  <h2 className="text-base font-semibold text-foreground md:text-lg">
                    {section.label}
                  </h2>
                  <p className="mt-1">{section.description}</p>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  {section.status}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}

