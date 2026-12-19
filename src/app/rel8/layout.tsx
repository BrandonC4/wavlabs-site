import type { Metadata } from "next";
import { Rel8Footer, Rel8Nav } from "../components/Rel8Chrome";
import { REL8_URL } from "@/lib/rel8-legal";

export const metadata: Metadata = {
  metadataBase: new URL(REL8_URL),
  title: { absolute: "rel8 — Connection without limits", template: "%s · rel8" },
  description:
    "rel8 is a proximity-first, inclusive app for meeting people nearby. No swiping, no matching, and consent controls that belong to you. Coming soon to iOS and Android.",
  icons: { icon: "/rel8-favicon.png", apple: "/rel8-apple-icon.png" },
  openGraph: { siteName: "rel8", images: ["/rel8-icon.png"] },
};

export default function Rel8Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-rel8 flex min-h-screen flex-col">
      <Rel8Nav />
      <main className="flex-1">{children}</main>
      <Rel8Footer />
    </div>
  );
}
