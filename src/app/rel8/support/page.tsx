import type { Metadata } from "next";
import { Rel8PageHeader } from "../../components/Rel8Chrome";

export const metadata: Metadata = { title: "Support", alternates: { canonical: "/support" } };

const h2 = "pt-4 text-2xl font-semibold tracking-tight text-ink";
const link = "text-ocean-bright underline underline-offset-2 hover:text-ink";

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-6 py-16 leading-relaxed text-ink-soft sm:py-20">
      <Rel8PageHeader title="Support" intro="rel8 is coming soon. Until then, and afterwards, we're one email away." />

      <h2 className={h2}>Contact us</h2>
      <p>
        Email <a className={link} href="mailto:support@wavlabs.dev">support@wavlabs.dev</a> about your account,
        a bug, billing or anything else. We read every message.
      </p>

      <h2 className={h2}>Safety and reporting</h2>
      <p>
        In the app, report anyone from their profile or from your chat with them. Reports go to a person on
        our team. If someone is in immediate danger, call your local emergency number first.
      </p>
      <p>
        Read the <a className={link} href="/guidelines">Community Guidelines</a> and how we handle{" "}
        <a className={link} href="/child-safety">child safety</a>.
      </p>

      <h2 className={h2}>Subscriptions</h2>
      <p>
        rel8+ is billed by Apple or Google, so you manage or cancel it in your App Store or Google Play
        subscriptions. Deleting your account doesn&apos;t cancel a store subscription.
      </p>

      <h2 className={h2}>Deleting your account</h2>
      <p>
        See <a className={link} href="/delete-account">how to delete your account</a> and what we delete.
      </p>

      <h2 id="law-enforcement" className={`${h2} scroll-mt-24`}>Law enforcement requests</h2>
      <p>
        Send requests to <a className={link} href="mailto:support@wavlabs.dev">support@wavlabs.dev</a> with the
        subject &ldquo;Law enforcement request&rdquo;, from an official address, with the legal process that
        applies. We disclose member data only when the law requires it, or in an emergency involving a risk of
        death or serious harm. Preservation requests are handled the same way.
      </p>
    </article>
  );
}
