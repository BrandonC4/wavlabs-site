import Link from "next/link";

// Header and footer for rel8.wavlabs.dev: the coming-soon page and the
// rel8 legal and support pages. Paths are relative to the rel8 host
// (the middleware maps rel8.wavlabs.dev/x to /rel8/x).

export function Rel8Wordmark({ className = "text-2xl" }: { className?: string }) {
  return (
    <span className={`font-extrabold leading-none tracking-tight ${className}`}>
      <span className="text-r8-champagne">rel</span>
      <span className="text-r8-coral">8</span>
    </span>
  );
}

export function Rel8Nav() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-r8-line/70 bg-r8-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label="rel8 home">
          <Rel8Wordmark />
        </Link>
        <div className="flex items-center gap-1 text-sm font-medium text-r8-soft sm:gap-2">
          <a href="/support" className="rounded-full px-3 py-2 transition hover:text-r8-ink">Support</a>
          <a href="/privacy" className="hidden rounded-full px-3 py-2 transition hover:text-r8-ink sm:block">Privacy</a>
          <span className="ml-2 rounded-full border border-r8-coral/40 px-4 py-2 font-semibold text-r8-coral">
            Coming soon
          </span>
        </div>
      </div>
    </nav>
  );
}

const cols = [
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Community Guidelines", href: "/guidelines" },
      { label: "Child Safety", href: "/child-safety" },
      { label: "Delete Account", href: "/delete-account" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Support", href: "/support" },
      { label: "support@wavlabs.dev", href: "mailto:support@wavlabs.dev" },
    ],
  },
];

export function Rel8Footer() {
  return (
    <footer className="border-t border-r8-line bg-r8-deep">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Rel8Wordmark className="text-3xl" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-r8-soft">
              Connection without limits. Meet people nearby, on your terms. 18+ only.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-r8-dim">{c.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-r8-soft transition hover:text-r8-ink">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-r8-line pt-8 text-sm text-r8-dim sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Wav Labs. All rights reserved.</p>
          <a href="https://wavlabs.dev" className="transition hover:text-r8-soft">A Wav Labs product</a>
        </div>
      </div>
    </footer>
  );
}

/** Title block shared by the rel8 info pages. */
export function Rel8PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mb-10">
      <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </header>
  );
}
