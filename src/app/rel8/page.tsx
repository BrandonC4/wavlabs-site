import type { Metadata } from "next";
import { MessageCircle, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Rel8Wordmark } from "../components/Rel8Chrome";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const features = [
  {
    icon: MapPin,
    title: "Who's nearby, at a glance",
    body: "A dense grid of real people around you. Your exact location is never shown to anyone.",
  },
  {
    icon: MessageCircle,
    title: "Just say hi",
    body: "No swiping and no waiting for a match. Message whoever you like.",
  },
  {
    icon: ShieldCheck,
    title: "Consent belongs to you",
    body: "Decide who can reach you and what they can send. Photo verification and fast reporting keep it real.",
  },
  {
    icon: Sparkles,
    title: "For everyone",
    body: "Inclusive from the first screen: describe yourself in your own words and choose who you're looking for.",
  },
];

export default function Rel8ComingSoon() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-r8-coral/15 blur-[160px]" />
        <div className="relative mx-auto max-w-4xl px-6 pt-24 pb-20 text-center sm:pt-32">
          <p className="inline-flex items-center gap-2 rounded-full border border-r8-line bg-r8-card/60 px-3.5 py-1.5 text-sm text-r8-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-r8-coral" />
            Coming soon to iOS and Android
          </p>
          <h1 className="mt-8">
            <Rel8Wordmark className="text-7xl sm:text-8xl" />
          </h1>
          <p className="mt-6 text-2xl font-medium text-r8-champagne sm:text-3xl">Connection without limits.</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-r8-soft">
            rel8 is a proximity-first, inclusive app for meeting people nearby. No swiping, no matching
            games, and consent controls that belong to the person receiving the message.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-3xl border border-r8-line bg-r8-card/70 p-6">
              <Icon className="h-6 w-6 text-r8-coral" aria-hidden />
              <h2 className="mt-5 text-lg font-semibold text-r8-ink">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-r8-soft">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="flistr" className="mx-auto max-w-4xl scroll-mt-24 px-6 pb-28">
        <div className="rounded-3xl border border-r8-coral/30 bg-gradient-to-br from-r8-card to-r8-bg p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-r8-coral">Flistr members</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-r8-ink">Flistr is becoming rel8.</h2>
          <p className="mt-4 leading-relaxed text-r8-soft">
            Flistr closed on <strong className="text-r8-ink">December 19, 2026</strong>, and rel8 is its
            replacement. Thank you for being part of Flistr. We&apos;ll email Flistr members when rel8 is ready
            to download.
          </p>
          <p className="mt-4 leading-relaxed text-r8-soft">
            Questions about your Flistr account or subscription? Email{" "}
            <a href="mailto:support@wavlabs.dev" className="text-r8-coral underline underline-offset-2">
              support@wavlabs.dev
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
