/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Image from "next/image";
import {
  MapPin,
  Sparkles,
  BadgeCheck,
  EyeOff,
  BellOff,
  ShieldCheck,
  Flame,
  Ban,
  UserCheck,
  Lock,
  ArrowRight,
  Plus,
} from "lucide-react";
import { L8rFooter, L8rNav } from "../components/L8rChrome";
import StoreBadges from "../components/StoreBadges";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/store-links";

const L8R_URL = "https://l8r.wavlabs.dev";
const TITLE = "l8r — gay dating & chat, nearby and private";
const DESCRIPTION =
  "l8r is the private, members-only way for gay men to meet who's nearby. Photo-verified profiles, discreet mode, no ads, no data selling. Free on iPhone and Android.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: L8R_URL },
  icons: {
    icon: [
      { url: "/l8r-icon.png", sizes: "512x512", type: "image/png" },
      { url: "/l8r-favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
    apple: [{ url: "/l8r-apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/l8r-icon.png"],
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: L8R_URL,
    siteName: "l8r",
    images: [{ url: "/l8r-og.png", width: 1200, height: 630, alt: "l8r — meet someone, l8r" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/l8r-og.png"],
  },
  other: {
    "apple-itunes-app": "app-id=6823320720",
  },
};

/* ─── Content ──────────────────────────────────────────────── */

const features = [
  {
    icon: MapPin,
    title: "Who's nearby, right now",
    desc: "A live grid of members around you, sorted by distance — not by an algorithm deciding who you should see.",
  },
  {
    icon: Sparkles,
    title: "Sparks",
    desc: "Send a lightweight “I'm interested” without having to write the perfect opener. See who sparked you in one place.",
  },
  {
    icon: BadgeCheck,
    title: "Photo verification",
    desc: "Optional selfie check, reviewed by a real person on our team — no face recognition, no faceprints. Verified members get a badge.",
  },
  {
    icon: EyeOff,
    title: "Incognito browsing",
    desc: "Look around without showing up in grids or view counts until you decide you want to be seen.",
  },
  {
    icon: BellOff,
    title: "Discreet mode",
    desc: "Notifications arrive as generic text — no names, no previews. Blur the app switcher and disguise the app icon too.",
  },
  {
    icon: Flame,
    title: "Burn messages",
    desc: "Remove a single message or clear an entire conversation whenever you want. Your chats, your call.",
  },
];

const steps = [
  {
    n: "01",
    title: "Create your profile",
    desc: "Age-checked at signup and strictly 18+. Add your photos, and get verified if you want the badge.",
  },
  {
    n: "02",
    title: "See who's around",
    desc: "Browse the nearby grid. Hide your distance or go incognito any time.",
  },
  {
    n: "03",
    title: "Spark, chat, meet",
    desc: "Send a spark or say hi. Take it from there — now, or l8r.",
  },
];

const promises = [
  { icon: Ban, title: "No ads. Ever.", desc: "We make money from optional premium features — never from your attention." },
  { icon: Lock, title: "Your data isn't for sale", desc: "We don't sell, rent or trade personal data. Not to advertisers, not to anyone." },
  { icon: UserCheck, title: "Real people only", desc: "No bots, no fake profiles to pad the grid. Reports go straight to human review." },
  { icon: ShieldCheck, title: "Adults only", desc: "Strictly 18+, with age checks at signup and zero tolerance for minors." },
];

const faqs = [
  {
    q: "Is l8r free?",
    a: "Yes. l8r is free to download and use, with a generous daily allowance of profile views. Premium adds unlimited browsing, advanced filters and incognito mode.",
  },
  {
    q: "Who is l8r for?",
    a: "l8r is a members-only app for adult gay men. Age is checked at signup and we remove any account that belongs to a minor.",
  },
  {
    q: "Can people see my exact location?",
    a: "Never. Others see an approximate distance, and you can hide even that in Settings. Premium members can also browse incognito.",
  },
  {
    q: "How do I block or report someone?",
    a: "From any profile or conversation. Blocking is instant and total, and every report is reviewed by a person.",
  },
];

/* ─── Phone mockup ─────────────────────────────────────────── */

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[270px] sm:w-[300px]">
      <div className="absolute -inset-10 rounded-full bg-l8r-ember/25 blur-[90px]" />
      <div className="relative rounded-[48px] border border-white/10 bg-[#0B0306] p-2.5 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.85)]">
        <div className="relative aspect-[920/2000] overflow-hidden rounded-[40px] bg-l8r-bg">
          <Image
            src="/screenshots/l8r-nearby.webp"
            alt="The l8r Nearby grid showing verified members close by"
            fill
            priority
            sizes="300px"
            className="object-cover object-top"
          />
        </div>
      </div>

      {/* floating spark card */}
      <div className="absolute -left-6 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-l8r-line bg-l8r-card/95 p-3 pr-4 shadow-2xl backdrop-blur sm:flex lg:-left-16">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-l8r-ember/20">
          <Sparkles className="h-4 w-4 text-l8r-ember" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-l8r-ink">New spark</p>
          <p className="text-xs text-l8r-soft">0.2 mi away</p>
        </div>
      </div>

      {/* floating verified card */}
      <div className="absolute -right-4 top-28 hidden items-center gap-2 rounded-2xl border border-l8r-line bg-l8r-card/95 px-3.5 py-2.5 shadow-2xl backdrop-blur sm:flex lg:-right-12">
        <BadgeCheck className="h-4 w-4 text-l8r-brass" />
        <p className="text-sm font-medium text-l8r-ink">Verified</p>
      </div>
    </div>
  );
}

/* ─── Page ─────────────────────────────────────────────────── */

export default function L8rPage() {
  return (
    <div className="flex flex-col bg-l8r-bg text-l8r-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MobileApplication",
            name: "l8r",
            operatingSystem: "iOS, Android",
            applicationCategory: "SocialNetworkingApplication",
            description: DESCRIPTION,
            url: L8R_URL,
            sameAs: [APP_STORE_URL, PLAY_STORE_URL],
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@type": "Organization", name: "Wav Labs", url: "https://wavlabs.dev" },
          }),
        }}
      />

      <L8rNav home />

      {/* ─── Hero ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="dot-grid absolute inset-0" />
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-l8r-ember/15 blur-[160px]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pt-16 pb-24 lg:grid-cols-[1.1fr_1fr] lg:pt-24 lg:pb-32">
          <div className="text-center lg:text-left">
            <div className="fade-up inline-flex items-center gap-2 rounded-full border border-l8r-line bg-l8r-card/80 px-3.5 py-1.5 text-sm font-medium text-l8r-brass">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Now on iPhone &amp; Android
            </div>
            <h1 className="fade-up-delay-1 mt-7 font-serif text-6xl leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              meet someone,
              <br />
              <span className="italic text-l8r-brass">l8r.</span>
            </h1>
            <p className="fade-up-delay-1 mx-auto mt-7 max-w-lg text-lg leading-relaxed text-l8r-soft sm:text-xl lg:mx-0">
              The private, members-only way for gay men to meet who&apos;s
              nearby. Real, verified people. No ads, no noise, no one
              looking over your shoulder.
            </p>
            <div className="fade-up-delay-2 mt-10 flex justify-center lg:justify-start">
              <StoreBadges />
            </div>
            <ul className="fade-up-delay-3 mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-l8r-dim lg:justify-start">
              <li className="flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-l8r-brass" />Photo-verified</li>
              <li className="flex items-center gap-1.5"><Ban className="h-4 w-4 text-l8r-brass" />Zero ads</li>
              <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-l8r-brass" />18+ only</li>
            </ul>
          </div>
          <div className="fade-up-delay-2">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* ─── Features ────────────────────────────────────────── */}
      <section id="features" className="scroll-mt-20 border-t border-l8r-line/60 bg-l8r-deep py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-l8r-ember">Features</p>
            <h2 className="mt-4 font-serif text-5xl leading-tight tracking-tight sm:text-6xl">
              Everything you need.
              <br />
              <span className="text-l8r-soft">Nothing you don&apos;t.</span>
            </h2>
            <p className="mt-6 text-lg text-l8r-soft">
              No swiping theatrics and no endless feed engineered to keep you
              scrolling. Open the app, see who&apos;s around, make a move.
            </p>
          </div>
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-l8r-line bg-l8r-line sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="group bg-l8r-deep p-8 transition hover:bg-l8r-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-l8r-line bg-l8r-card text-l8r-brass transition group-hover:border-l8r-brass/40">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-l8r-soft">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How it works ────────────────────────────────────── */}
      <section className="py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-l8r-ember">How it works</p>
            <h2 className="mt-4 font-serif text-5xl tracking-tight sm:text-6xl">Three steps. That&apos;s it.</h2>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-3xl border border-l8r-line bg-l8r-card/60 p-8">
                <span className="font-serif text-5xl text-l8r-ember">{s.n}</span>
                <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-l8r-soft">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Privacy & safety ────────────────────────────────── */}
      <section id="privacy" className="scroll-mt-20 py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-l8r-line bg-gradient-to-br from-l8r-card to-l8r-deep p-8 sm:p-14">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-l8r-ember/15 blur-[100px]" />
            <div className="relative grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-l8r-ember">Privacy &amp; safety</p>
                <h2 className="mt-4 font-serif text-5xl leading-tight tracking-tight sm:text-6xl">
                  Discretion isn&apos;t a feature.
                  <span className="italic text-l8r-brass"> It&apos;s the product.</span>
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-l8r-soft">
                  Built by a small, independent team that answers to its
                  members — not advertisers. Here&apos;s what that means in
                  practice.
                </p>
                <a
                  href="/privacy"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-l8r-brass transition hover:gap-3"
                >
                  Read our privacy policy <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {promises.map((p) => (
                  <div key={p.title} className="rounded-2xl border border-l8r-line bg-l8r-bg/60 p-6">
                    <p.icon className="h-6 w-6 text-l8r-ember" />
                    <h3 className="mt-4 font-semibold">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-l8r-soft">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─────────────────────────────────────────────── */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-serif text-5xl tracking-tight">Questions, answered.</h2>
          <div className="mt-12 divide-y divide-l8r-line border-y border-l8r-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 text-l8r-brass transition group-open:rotate-45" />
                </summary>
                <p className="mt-3 pr-10 leading-relaxed text-l8r-soft">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-l8r-soft">
            More in our{" "}
            <a href="/support" className="font-medium text-l8r-brass underline-offset-4 hover:underline">
              help center
            </a>
            .
          </p>
        </div>
      </section>

      {/* ─── Download ────────────────────────────────────────── */}
      <section id="download" className="scroll-mt-20 px-6 pt-12 pb-28">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] border border-l8r-line bg-l8r-card px-6 py-20 text-center sm:px-16">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/3 rounded-full bg-l8r-ember/30 blur-[110px]" />
          <div className="relative">
            <img
              src="/l8r-lantern.png"
              alt=""
              className="mx-auto h-24 w-24 drop-shadow-[0_0_60px_rgba(214,50,66,0.55)]"
            />
            <h2 className="mt-8 font-serif text-5xl tracking-tight sm:text-6xl">
              Someone&apos;s nearby.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-l8r-soft">
              Free on iPhone and Android. Set up your profile in minutes.
            </p>
            <div className="mt-10 flex justify-center">
              <StoreBadges />
            </div>
          </div>
        </div>
      </section>

      <L8rFooter />
    </div>
  );
}
