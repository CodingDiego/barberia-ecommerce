import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-[radial-gradient(circle_at_top,_rgba(217,164,65,0.12),_transparent_55%),_#05040A]">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground md:flex md:items-start md:justify-between md:gap-10 md:px-6 lg:px-8">
        <div className="space-y-2">
          <p className="text-base font-semibold text-foreground">Rosario Barbería</p>
          <p>Dirección de ejemplo · Rosario, Santa Fe</p>
          <p>Mar – Sáb · 10:00 – 20:00</p>
        </div>
        <div className="mt-6 flex gap-10 md:mt-0">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Visitar
            </p>
            <ul className="space-y-1">
              <li>
                <Link
                  href="/appointments"
                  className="hover:text-foreground"
                >
                  Reservar turno
                </Link>
              </li>
              <li>
                <Link
                  href="/customer"
                  className="hover:text-foreground"
                >
                  Área de cliente
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Redes
            </p>
            <ul className="space-y-1">
              <li>
                <span className="cursor-default">Instagram · @rosariobarberia</span>
              </li>
              <li>
                <span className="cursor-default">Facebook · /rosario-barberia</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-border/70 py-3 text-center text-xs text-muted-foreground">
        © 2026 Rosario Barbería. Todos los derechos reservados.
      </div>
    </footer>
  );
}

