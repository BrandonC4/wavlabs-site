/* eslint-disable @next/next/no-img-element */

// Header and footer shared by the l8r landing page and the l8r
// info pages (support, privacy, terms, guidelines, ...).

export function L8rNav({ home = false }: { home?: boolean }) {
  // On the landing page, section links are in-page anchors; elsewhere
  // they point back to the landing page.
  const base = home ? "" : "/l8r";
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-l8r-line/60 bg-l8r-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a href="/l8r" className="flex items-center gap-2">
          <img src="/l8r-lantern.png" alt="" width={32} height={32} className="h-8 w-8" />
          <span className="font-serif text-2xl leading-none text-l8r-ink">l8r</span>
        </a>
        <div className="flex items-center gap-1 text-sm font-medium text-l8r-soft sm:gap-2">
          <a href={`${base}#features`} className="hidden rounded-full px-3 py-2 transition hover:text-l8r-ink sm:block">
            Features
          </a>
          <a href={`${base}#privacy`} className="hidden rounded-full px-3 py-2 transition hover:text-l8r-ink sm:block">
            Privacy
          </a>
          <a href="/support" className="hidden rounded-full px-3 py-2 transition hover:text-l8r-ink sm:block">
            Support
          </a>
          <a
            href={`${base}#download`}
            className="ml-2 rounded-full bg-l8r-ember px-4 py-2 font-semibold text-white transition hover:bg-l8r-ember-hover"
          >
            Download
          </a>
        </div>
      </div>
    </nav>
  );
}

const footerCols = [
  {
    title: "l8r",
    links: [
      { label: "Features", href: "/l8r#features" },
      { label: "Privacy & safety", href: "/l8r#privacy" },
      { label: "Download", href: "/l8r#download" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Community Guidelines", href: "/guidelines" },
      { label: "Child Safety", href: "/child-safety" },
      { label: "Delete Account", href: "/delete-account" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "support@wavlabs.dev", href: "mailto:support@wavlabs.dev" },
      { label: "Report a bug", href: "mailto:bugs@wavlabs.dev" },
    ],
  },
];

export function L8rFooter() {
  return (
    <footer className="border-t border-l8r-line bg-l8r-deep">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="/l8r" className="flex items-center gap-2">
              <img src="/l8r-lantern.png" alt="" className="h-9 w-9" />
              <span className="font-serif text-3xl leading-none text-l8r-ink">l8r</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-l8r-soft">
              The private, members-only way for gay men to meet who&apos;s
              nearby. 18+ only.
            </p>
          </div>
          {footerCols.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-l8r-dim">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-l8r-soft transition hover:text-l8r-ink">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-l8r-line pt-8 text-sm text-l8r-dim sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Wav Labs. All rights reserved.</p>
          <a href="https://wavlabs.dev" className="flex items-center gap-2 transition hover:text-l8r-soft">
            <img src="/wavlabs-logo.png" alt="" className="h-4 w-4" />
            A Wav Labs product
          </a>
        </div>
      </div>
    </footer>
  );
}
