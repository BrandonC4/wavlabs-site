/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Lock, EyeOff, Mail } from "lucide-react";

const L8R_URL = "https://l8r.wavlabs.dev";
const REL8_URL = "https://rel8.wavlabs.dev";
const TITLE = "Wav Labs — social apps that put people first";
const DESCRIPTION =
  "Wav Labs is an independent studio building consumer social apps — l8r and rel8 — with a simple rule: users first. No ads, no data selling, no engagement tricks.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Wav Labs",
    images: [{ url: "/api/og", width: 1200, height: 630, alt: "Wav Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/api/og"],
  },
};

const principles = [
  {
    icon: Heart,
    title: "Users first, always",
    desc: "Every product decision starts with one question: is this good for the person using it? If the answer is no, we don't ship it.",
  },
  {
    icon: Lock,
    title: "Private by design",
    desc: "Your data is yours. We don't sell it, we don't mine it, and we don't use it to target ads — because there are no ads.",
  },
  {
    icon: EyeOff,
    title: "No dark patterns",
    desc: "No infinite feeds, fake notifications or manufactured urgency. Our apps should earn your time, not trap it.",
  },
];

const nevers = [
  "Sell or rent your personal data",
  "Show you ads",
  "Pad our apps with bots or fake profiles",
  "Design for compulsive scrolling",
];

const team = [
  {
    initials: "BC",
    name: "Brandon Currie",
    role: "Co-Founder & CEO",
    tone: "bg-ocean/15 text-ocean-glow",
    bio: "Technical founder and primary builder. Self-taught full-stack engineer across frontend, backend, infrastructure and realtime systems. Designed and built l8r and Flistr from the ground up.",
  },
  {
    initials: "JS",
    name: "Jonathan Snyder",
    role: "Co-Founder & COO",
    tone: "bg-coral/15 text-coral",
    bio: "Operations and user experience lead with a background in sales and customer behavior. Shapes onboarding, accessibility and the real-world usability of everything we ship.",
  },
];

function Nav() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-sand/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-ink">
          <Image src="/wavlabs-logo.png" alt="" width={30} height={28} className="h-7 w-auto" />
          Wav Labs
        </Link>
        <div className="flex items-center gap-1 text-sm font-medium text-ink-soft">
          <a href="#products" className="hidden rounded-full px-3 py-2 transition hover:text-ink sm:block">Products</a>
          <a href="#principles" className="hidden rounded-full px-3 py-2 transition hover:text-ink sm:block">Principles</a>
          <a href="#team" className="hidden rounded-full px-3 py-2 transition hover:text-ink sm:block">Team</a>
          <a
            href="#contact"
            className="ml-2 rounded-full bg-ink px-4 py-2 font-semibold text-sand transition hover:bg-white"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col bg-sand text-ink">
      <Nav />

      {/* ─── Hero ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="dot-grid absolute inset-0" />
        <div className="absolute -top-32 left-[10%] h-[460px] w-[460px] rounded-full bg-ocean/20 blur-[150px]" />
        <div className="absolute top-20 right-[5%] h-[380px] w-[380px] rounded-full bg-[#2563EB]/15 blur-[150px]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pt-20 pb-24 lg:grid-cols-[1.15fr_1fr] lg:pt-28 lg:pb-32">
          <div>
            <p className="fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-sm text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-ocean-bright" />
              Independent product studio · Las Vegas
            </p>
            <h1 className="fade-up-delay-1 mt-7 max-w-[13ch] text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">
              Social apps people can{" "}
              <span className="text-gradient-ocean">actually trust.</span>
            </h1>
            <p className="fade-up-delay-1 mt-7 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              Wav Labs builds consumer social products for real human
              connection. No ads, no data selling, no engagement tricks —
              just apps that respect the people who use them.
            </p>
            <div className="fade-up-delay-2 mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ocean px-7 py-3.5 font-semibold text-white transition hover:bg-ocean-bright"
              >
                See our products <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-ink transition hover:border-white/35"
              >
                Get in touch
              </a>
            </div>
          </div>

          {/* Product cards visual */}
          <div className="fade-up-delay-2 relative mx-auto h-[380px] w-full max-w-[440px]">
            <a
              href={L8R_URL}
              className="absolute left-0 top-0 w-[78%] -rotate-3 rounded-3xl border border-l8r-line bg-gradient-to-br from-l8r-card to-l8r-bg p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] transition hover:-rotate-1"
            >
              <div className="flex items-center justify-between">
                <img src="/l8r-lantern.png" alt="" className="h-14 w-14 drop-shadow-[0_0_30px_rgba(214,50,66,0.55)]" />
                <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">Live</span>
              </div>
              <p className="mt-8 font-serif text-5xl leading-none text-l8r-ink">l8r</p>
              <p className="mt-2 text-sm text-l8r-brass">meet someone, l8r</p>
            </a>
            <a
              href={REL8_URL}
              className="absolute bottom-0 right-0 w-[78%] rotate-3 rounded-3xl border border-r8-line bg-gradient-to-br from-r8-card to-r8-bg p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] transition hover:rotate-1"
            >
              <div className="flex items-center justify-between">
                <Image src="/rel8-icon.png" alt="" width={56} height={56} className="h-14 w-14 rounded-2xl" />
                <span className="rounded-full bg-r8-coral/10 px-2.5 py-1 text-xs font-medium text-r8-coral">Coming soon</span>
              </div>
              <p className="mt-8 text-5xl font-extrabold leading-none tracking-tight">
                <span className="text-r8-champagne">rel</span>
                <span className="text-r8-coral">8</span>
              </p>
              <p className="mt-2 text-sm text-r8-champagne">connection without limits</p>
            </a>
          </div>
        </div>
      </section>

      {/* ─── Stats strip ─────────────────────────────────────── */}
      <section className="border-y border-white/5 bg-foam">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-white/5 px-6 md:grid-cols-4 md:divide-x">
          {[
            { k: "2", v: "social products" },
            { k: "iOS + Android", v: "native apps" },
            { k: "0", v: "ads, anywhere" },
            { k: "0", v: "bytes of data sold" },
          ].map((s) => (
            <div key={s.v} className="py-8 text-center md:py-10">
              <p className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{s.k}</p>
              <p className="mt-1 text-sm text-ink-soft">{s.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Products ────────────────────────────────────────── */}
      <section id="products" className="scroll-mt-20 py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ocean-bright">Products</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            What we&apos;re building.
          </h2>

          <div className="mt-14 space-y-6">
            {/* l8r */}
            <a
              href={L8R_URL}
              className="group relative grid overflow-hidden rounded-[2rem] border border-l8r-line bg-l8r-bg md:grid-cols-[1.2fr_1fr]"
            >
              <div className="relative z-10 p-8 sm:p-12">
                <div className="flex items-center gap-3">
                  <img src="/l8r-lantern.png" alt="" className="h-12 w-12" />
                  <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                    Available on iOS &amp; Android
                  </span>
                </div>
                <h3 className="mt-8 font-serif text-6xl leading-none text-l8r-ink">l8r</h3>
                <p className="mt-3 text-lg text-l8r-brass">meet someone, l8r.</p>
                <p className="mt-5 max-w-md leading-relaxed text-l8r-soft">
                  The private, members-only way for gay men to meet who&apos;s
                  nearby. Photo verification, discreet mode and a grid of real
                  people — with no ads and no data selling.
                </p>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold text-l8r-ink transition group-hover:gap-3">
                  Visit l8r.wavlabs.dev <ArrowRight className="h-4 w-4 text-l8r-ember" />
                </span>
              </div>
              <div className="relative hidden min-h-[360px] md:block">
                <div className="absolute right-1/2 top-1/2 h-72 w-72 translate-x-1/2 -translate-y-1/2 rounded-full bg-l8r-ember/25 blur-[90px]" />
                <div className="absolute left-1/2 top-12 w-[210px] -translate-x-1/2 rotate-6 rounded-[36px] border border-white/10 bg-black p-2 shadow-2xl transition duration-500 group-hover:rotate-3 group-hover:-translate-y-2">
                  <div className="relative aspect-[920/2000] overflow-hidden rounded-[30px]">
                    <Image
                      src="/screenshots/l8r-nearby.webp"
                      alt="l8r app screenshot"
                      fill
                      sizes="210px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </a>

            {/* rel8 */}
            <a
              href={REL8_URL}
              className="group relative block overflow-hidden rounded-[2rem] border border-r8-line bg-gradient-to-br from-r8-card to-r8-bg p-8 sm:p-12"
            >
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-r8-coral/15 blur-[100px]" />
              <div className="relative grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
                <div>
                  <div className="flex items-center gap-3">
                    <Image src="/rel8-icon.png" alt="" width={48} height={48} className="h-12 w-12 rounded-xl" />
                    <span className="rounded-full bg-r8-coral/10 px-2.5 py-1 text-xs font-medium text-r8-coral">
                      Coming soon to iOS &amp; Android
                    </span>
                  </div>
                  <h3 className="mt-8 text-6xl font-extrabold leading-none tracking-tight">
                    <span className="text-r8-champagne">rel</span>
                    <span className="text-r8-coral">8</span>
                  </h3>
                  <p className="mt-3 text-lg text-r8-champagne">Connection without limits.</p>
                  <p className="mt-5 max-w-md leading-relaxed text-r8-soft">
                    A proximity-first, inclusive app for meeting people nearby. No swiping, no matching
                    games, and consent controls that belong to the person receiving the message.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 font-semibold text-r8-ink transition group-hover:gap-3 md:justify-self-end">
                  Visit rel8.wavlabs.dev <ArrowRight className="h-4 w-4 text-r8-coral" />
                </span>
              </div>
            </a>

            {/* Flistr: closing, replaced by rel8 */}
            <a
              href={`${REL8_URL}/#flistr`}
              className="group flex flex-col gap-5 rounded-[2rem] border border-[#2E2E35] bg-[#0E0E12] p-8 sm:flex-row sm:items-center sm:p-10"
            >
              <Image src="/flistr-logo.png" alt="" width={48} height={48} className="h-12 w-12 rounded-xl opacity-70 grayscale" />
              <div className="flex-1">
                <p className="text-xl font-semibold text-[#E1E1E3]">Flistr closed on December 19, 2026.</p>
                <p className="mt-1 leading-relaxed text-[#93939E]">
                  rel8 replaces it. Thank you to everyone who was part of Flistr.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-semibold text-[#E1E1E3] transition group-hover:gap-3">
                What this means <ArrowRight className="h-4 w-4 text-r8-coral" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ─── Principles ──────────────────────────────────────── */}
      <section id="principles" className="scroll-mt-20 border-t border-white/5 bg-foam py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ocean-bright">Principles</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Built for people who deserve better.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                Most social apps are built to harvest attention and data. We
                think there&apos;s a better business in building something
                people genuinely like using.
              </p>
              <div className="mt-10 rounded-2xl border border-white/5 bg-surface/60 p-6">
                <p className="text-sm font-semibold text-ink">We will never:</p>
                <ul className="mt-4 space-y-3">
                  {nevers.map((n) => (
                    <li key={n} className="flex items-center gap-3 text-ink-soft">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coral/15 text-xs font-bold text-coral">
                        ✕
                      </span>
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-4">
              {principles.map((p, i) => (
                <div
                  key={p.title}
                  className="flex gap-6 rounded-2xl border border-white/5 bg-surface/40 p-7 transition hover:border-ocean/30"
                >
                  <span className="font-mono text-sm text-ink-dim">0{i + 1}</span>
                  <div>
                    <div className="flex items-center gap-3">
                      <p.icon className="h-5 w-5 text-ocean-bright" />
                      <h3 className="text-xl font-semibold">{p.title}</h3>
                    </div>
                    <p className="mt-3 leading-relaxed text-ink-soft">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Team ────────────────────────────────────────────── */}
      <section id="team" className="scroll-mt-20 py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ocean-bright">Team</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Small team. Direct line.
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-ink-soft">
            No layers of management between you and the people building the
            product. When you write in, the people building it read it.
          </p>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {team.map((m) => (
              <div key={m.name} className="rounded-3xl border border-white/5 bg-surface/50 p-8">
                <div className="flex items-center gap-4">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-semibold ${m.tone}`}>
                    {m.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{m.name}</h3>
                    <p className="text-sm text-ink-soft">{m.role}</p>
                  </div>
                </div>
                <p className="mt-6 leading-relaxed text-ink-soft">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Contact CTA ─────────────────────────────────────── */}
      <section id="contact" className="scroll-mt-20 px-6 pb-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-ocean/20 px-6 py-20 text-center sm:px-16">
          <div className="wave-gradient absolute inset-0 opacity-60" />
          <div className="absolute inset-0 bg-sand/40" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Let&apos;s talk.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-white/80">
              Press, partnerships, feedback or support — we read every
              message and reply within 48 hours.
            </p>
            <a
              href="mailto:support@wavlabs.dev"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-sand transition hover:scale-[1.03]"
            >
              <Mail className="h-4 w-4" /> support@wavlabs.dev
            </a>
          </div>
        </div>
      </section>

      {/* ─── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-white/5 bg-foam">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <Link href="/" className="flex items-center gap-2.5 text-lg font-semibold text-ink">
                <Image src="/wavlabs-logo.png" alt="" width={28} height={26} className="h-6 w-auto" />
                Wav Labs
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
                Consumer social products that put people first. Built with
                care in Las Vegas.
              </p>
            </div>
            {[
              { t: "Products", l: [["l8r", L8R_URL], ["rel8", REL8_URL]] },
              { t: "Company", l: [["Principles", "#principles"], ["Team", "#team"], ["Contact", "#contact"]] },
              { t: "Legal", l: [["Privacy", "/privacy"], ["Terms", "/terms"], ["Support", "/support"]] },
            ].map((c) => (
              <div key={c.t}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-dim">{c.t}</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {c.l.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="text-ink-soft transition hover:text-ink">{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-14 border-t border-white/5 pt-8 text-sm text-ink-dim">
            &copy; {new Date().getFullYear()} Wav Labs. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
