import type { ReactNode } from "react";

type PageShellProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  children: ReactNode;
};

export function PageShell({
  title,
  description,
  eyebrow,
  children,
}: PageShellProps) {
  return (
    <main className="bg-background">
      <div className="w-full px-4 py-10 md:px-6 md:py-14 lg:px-10 lg:py-16 xl:px-12">
        <header className="max-w-3xl space-y-3 md:space-y-4">
          {eyebrow ? (
            <p className="animate-fade-in-up text-[11px] font-semibold uppercase tracking-[0.24em] text-accent/80 md:text-xs">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="animate-fade-in-up animate-delay-100 text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="animate-fade-in-up animate-delay-200 text-sm text-muted-foreground md:text-base">
              {description}
            </p>
          ) : null}
        </header>
        <div className="animate-fade-in-up animate-delay-300 mt-8 space-y-6 md:mt-10 md:space-y-8">{children}</div>
      </div>
    </main>
  );
}

