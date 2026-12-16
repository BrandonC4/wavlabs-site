import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/store-links";

function AppleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 512" aria-hidden="true" className={className} fill="currentColor">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

function PlayLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true" className={className}>
      <path fill="#34A853" d="M48 59.5v393c0 9.3 5.4 17.4 13.2 21.2L284 256 61.2 38.3C53.4 42.1 48 50.2 48 59.5z" />
      <path fill="#FBBC04" d="M357.6 182.4 284 256l73.6 73.6 89.2-51c25.5-14.6 25.5-30.6 0-45.2z" />
      <path fill="#EA4335" d="M284 256 61.2 473.7c6.6 3.2 14.7 3 21.6-1l274.8-142.9z" />
      <path fill="#4285F4" d="M82.8 39.3c-6.9-4-15-4.2-21.6-1L284 256l73.6-73.6z" />
    </svg>
  );
}

const badge =
  "group flex h-14 min-w-[190px] items-center gap-3 rounded-2xl border border-white/15 bg-black px-5 text-white transition hover:-translate-y-0.5 hover:border-white/35";

export default function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a href={APP_STORE_URL} className={badge} aria-label="Download l8r on the App Store">
        <AppleLogo className="h-7 w-7" />
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[11px] font-medium text-white/70">Download on the</span>
          <span className="text-lg font-semibold tracking-tight">App Store</span>
        </span>
      </a>
      <a href={PLAY_STORE_URL} className={badge} aria-label="Get l8r on Google Play">
        <PlayLogo className="h-7 w-7" />
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[11px] font-medium uppercase tracking-wide text-white/70">Get it on</span>
          <span className="text-lg font-semibold tracking-tight">Google Play</span>
        </span>
      </a>
    </div>
  );
}
