"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
};

const primaryNav: NavItem[] = [
  { href: "/", label: "Inicio" },
  { href: "/services", label: "Servicios" },
  { href: "/barbers", label: "Barberos" },
  { href: "/about", label: "Nosotros" },
  { href: "/appointments", label: "Reservas" },
  { href: "/customer", label: "Cliente" },
];

const secondaryNav: NavItem[] = [
  { href: "/login", label: "Iniciar sesión" },
  { href: "/signup", label: "Registrarse" },
  { href: "/dashboard", label: "Admin" },
];

function NavLink({ href, label }: NavItem) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  const baseClasses =
    "inline-flex items-center rounded-full px-3.5 py-1.5 text-xs md:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  const stateClasses = isActive
    ? "bg-accent text-black shadow-sm hover:bg-accent/90"
    : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted/60";

  return (
    <Link
      href={href}
      className={`${baseClasses} ${stateClasses}`}
      aria-current={isActive ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

export function Header() {
  return (
    <header className="animate-fade-in border-b border-border/70 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 py-3 md:px-6 md:py-4 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="rounded-full border border-border/80 bg-[rgba(59,20,23,0.9)] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.22em] text-accent/90">
              Rosario
            </span>
            <span className="text-sm font-semibold tracking-[0.3em] uppercase text-foreground md:text-base">
              Barbería
            </span>
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {primaryNav.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
          </nav>
          <nav className="hidden items-center gap-1 md:flex">
            {secondaryNav.map((item) => (
              <NavLink key={item.href} {...item} />
            ))}
          </nav>
        </div>
        <nav className="mt-3 flex gap-2 overflow-x-auto pb-1 md:hidden">
          {primaryNav.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>
      </div>
    </header>
  );
}

