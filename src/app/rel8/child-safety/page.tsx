import type { Metadata } from "next";
import { Rel8PageHeader } from "../../components/Rel8Chrome";

export const metadata: Metadata = { title: "Child safety standards", alternates: { canonical: "/child-safety" } };

const h2 = "pt-4 text-2xl font-semibold tracking-tight text-ink";
const link = "text-ocean-bright underline underline-offset-2 hover:text-ink";

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 px-6 py-16 leading-relaxed text-ink-soft sm:py-20">
      <Rel8PageHeader
        title="Child safety standards"
        intro="rel8 has zero tolerance for child sexual abuse and exploitation (CSAE), including child sexual abuse material (CSAM)."
      />

      <h2 className={h2}>Adults only</h2>
      <p>
        rel8 is for people 18 and older. Everyone gives their date of birth when they join, and we close any
        account we learn belongs to someone under 18.
      </p>

      <h2 className={h2}>What is prohibited</h2>
      <p>
        Any content or behavior that sexualizes, exploits or endangers minors: CSAM of any kind, grooming,
        sextortion, trafficking, or trying to contact a minor. Breaking this rule means a permanent ban and a
        report to the authorities.
      </p>

      <h2 className={h2}>How we detect and act</h2>
      <ul className="list-disc space-y-2 pl-6 marker:text-ocean">
        <li>Members can report a profile or a conversation in the app. Reports involving minors are reviewed first.</li>
        <li>Profile photos are screened automatically, and images are checked against known-CSAM hash lists.</li>
        <li>
          When we find CSAM, we remove it, ban the account, preserve the evidence as the law requires, and report it
          to the National Center for Missing &amp; Exploited Children (NCMEC) through the CyberTipline.
        </li>
        <li>We cooperate with law enforcement investigating child exploitation.</li>
      </ul>

      <h2 className={h2}>Report a concern</h2>
      <p>
        In the app, use Report on the profile or in the chat. You can also email{" "}
        <a className={link} href="mailto:support@wavlabs.dev?subject=Child%20safety">support@wavlabs.dev</a> with the
        subject &ldquo;Child safety&rdquo;. If a child is in immediate danger, contact local law enforcement. You can
        also report directly to NCMEC at{" "}
        <a className={link} href="https://report.cybertip.org">report.cybertip.org</a>.
      </p>

      <h2 className={h2}>Child safety contact</h2>
      <p>
        Wav Labs&apos; designated contact for child safety, including questions about these standards, is{" "}
        <a className={link} href="mailto:support@wavlabs.dev">support@wavlabs.dev</a>.
      </p>
    </article>
  );
}
