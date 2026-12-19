import type { Metadata } from "next";
import { Rel8PageHeader } from "../../components/Rel8Chrome";

export const metadata: Metadata = { title: "Delete your account", alternates: { canonical: "/delete-account" } };

const h2 = "pt-4 text-2xl font-semibold tracking-tight text-ink";
const link = "text-ocean-bright underline underline-offset-2 hover:text-ink";

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-6 py-16 leading-relaxed text-ink-soft sm:py-20">
      <Rel8PageHeader
        title="Delete your rel8 account"
        intro="You can delete your account at any time. Deletion is permanent and can't be undone."
      />

      <h2 className={h2}>In the app</h2>
      <ol className="list-decimal space-y-2 pl-6 marker:text-ocean">
        <li>Open rel8 and go to <strong className="text-ink">Profile → Account</strong>.</li>
        <li>Tap <strong className="text-ink">Delete account</strong> and confirm.</li>
      </ol>

      <h2 className={h2}>Without the app</h2>
      <p>
        Email <a className={link} href="mailto:support@wavlabs.dev?subject=Delete%20my%20rel8%20account">support@wavlabs.dev</a>{" "}
        from the email address on your account, with the subject &ldquo;Delete my rel8 account&rdquo;. We may ask
        you to confirm it&apos;s you, then delete the account and tell you when it&apos;s done.
      </p>

      <h2 className={h2}>What we delete</h2>
      <ul className="list-disc space-y-2 pl-6 marker:text-ocean">
        <li>Your profile, photos and albums</li>
        <li>Your messages and conversations</li>
        <li>Your location and favorites</li>
        <li>Your devices and notification tokens</li>
      </ul>

      <h2 className={h2}>What we keep, and for how long</h2>
      <p>
        Some safety records, such as reports and moderation decisions, are kept for a limited time after an
        account closes, to stop banned members returning and to meet legal duties. Backups are overwritten on a
        rolling schedule. The <a className={link} href="/privacy">Privacy Policy</a> gives the periods.
      </p>

      <h2 className={h2}>Subscriptions</h2>
      <p>
        Deleting your account doesn&apos;t cancel a rel8+ subscription. Cancel it in your App Store or Google
        Play subscriptions so you aren&apos;t charged again.
      </p>
    </article>
  );
}
