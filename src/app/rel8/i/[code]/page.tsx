import type { Metadata } from "next";

/**
 * Landing page for rel8 invite links: rel8.wavlabs.dev/i/CODE.
 * Shows the code, opens the app if it's installed (rel8://invite/CODE,
 * which keeps the code until sign-up), and links to the App Store if not.
 * The code is only ever shown back to the visitor; nothing is looked up
 * or logged here, and nothing about the person who shared it is shown.
 */
const APP_STORE = "https://apps.apple.com/app/id6849746634";

function clean(raw: string): string | null {
  const c = decodeURIComponent(raw).toUpperCase().replace(/[^A-Z0-9]/g, "");
  return /^[A-HJ-NP-Z2-9]{6}$/.test(c) ? c : null;
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "You're invited to rel8",
    description: "Join with a friend's code and you both get a week of rel8+ free.",
    // Personal links: keep them out of search results.
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const code = clean((await params).code);
  const btn =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-semibold transition-colors";
  return (
    <article className="mx-auto max-w-xl px-6 py-16 text-center leading-relaxed text-ink-soft sm:py-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-ocean-bright">You&apos;re invited</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Join a friend on rel8</h1>
      <p className="mt-4 text-lg">
        rel8 is a new app for meeting people nearby. Join with your friend&apos;s code, finish your profile,
        and you both get a week of rel8+ free.
      </p>

      {code ? (
        <>
          <div className="mx-auto mt-10 max-w-xs rounded-2xl border border-white/10 bg-white/5 px-6 py-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">Your friend&apos;s code</p>
            <p className="mt-2 font-mono text-4xl font-semibold tracking-[0.3em] text-ink" aria-label={code.split("").join(" ")}>
              {code}
            </p>
          </div>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a className={`${btn} bg-ocean-bright text-black hover:opacity-90`} href={`rel8://invite/${code}`}>
              Open in rel8
            </a>
            <a className={`${btn} border border-white/15 text-ink hover:bg-white/5`} href={APP_STORE}>
              Get rel8 on the App Store
            </a>
          </div>
          <p className="mt-6 text-sm">
            New to rel8? Install it, then open this link again, or enter <strong className="text-ink">{code}</strong>{" "}
            under Profile &rsaquo; Invite friends in your first 14 days.
          </p>
        </>
      ) : (
        <>
          <p className="mt-10">This invite link doesn&apos;t look right. Ask your friend to share it again.</p>
          <div className="mt-8">
            <a className={`${btn} bg-ocean-bright text-black hover:opacity-90`} href={APP_STORE}>
              Get rel8 on the App Store
            </a>
          </div>
        </>
      )}

      <p className="mt-12 text-xs">
        Rewards need a new account, the code entered within 14 days, and a finished profile with a photo. Free
        rel8+ doesn&apos;t renew or charge you. See the <a className="underline" href="/terms">Terms</a>.
      </p>
    </article>
  );
}
