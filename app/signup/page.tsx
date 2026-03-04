import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="bg-[radial-gradient(circle_at_top,_rgba(217,164,65,0.18),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(5,8,22,0.9),_#05040A)]">
      <div className="mx-auto flex min-h-[60vh] max-w-6xl items-center justify-center px-4 py-10 md:px-6 md:py-16 lg:px-8">
        <div className="animate-fade-in-up w-full max-w-md rounded-3xl border border-border/80 bg-[color:var(--surface-elevated)] p-6 text-sm text-muted-foreground shadow-[0_22px_60px_rgba(0,0,0,0.9)] backdrop-blur-sm md:p-7">
          <header className="space-y-2 text-center md:space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent/80 md:text-xs">
              Acceso cliente
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Crear cuenta
            </h1>
            <p className="text-xs text-muted-foreground md:text-sm">
              Guardá tus datos para reservas más rápidas y favoritos.
            </p>
          </header>

          <form className="mt-6 space-y-4" aria-label="Formulario de registro">
            <div className="space-y-1.5 text-sm">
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
                autoComplete="name"
                className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
                placeholder="Juan Pérez"
              />
            </div>
            <div className="space-y-1.5 text-sm">
              <label
                htmlFor="email"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-1.5 text-sm">
              <label
                htmlFor="password"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
              >
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
                placeholder="••••••••"
              />
            </div>
            <div className="space-y-1.5 text-sm">
              <label
                htmlFor="confirm"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
              >
                Confirmar contraseña
              </label>
              <input
                id="confirm"
                name="confirm"
                type="password"
                autoComplete="new-password"
                className="w-full rounded-2xl border border-border/70 bg-[color:var(--surface-elevated)] px-3.5 py-2.5 text-sm text-foreground outline-none transition focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/70"
                placeholder="••••••••"
              />
            </div>

            <div className="text-xs text-muted-foreground">
              Los campos son solo de prueba. El registro se conectará al sistema de autenticación real más adelante.
            </div>

            <button
              type="button"
              className="inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-black shadow-sm transition hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--surface-elevated)]"
            >
              Crear cuenta
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-muted-foreground">
            ¿Ya tenés cuenta?{" "}
            <Link
              href="/login"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Iniciar sesión
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}

