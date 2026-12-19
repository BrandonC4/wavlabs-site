import type { Metadata } from "next";
import { Markdown } from "@/lib/markdown";
import { hidePending, rel8Legal } from "@/lib/rel8-legal";
import { Rel8PageHeader } from "../../components/Rel8Chrome";

export const metadata: Metadata = { title: "Community Guidelines", alternates: { canonical: "/guidelines" } };

export default function Page() {
  const { body, pending } = rel8Legal("COMMUNITY_GUIDELINES");
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <Rel8PageHeader title="Community Guidelines" />
      {hidePending && pending.length > 0 ? (
        <p className="leading-relaxed text-ink-soft">
          This document is being finalized and will be published here before rel8 launches. Questions in the
          meantime:{" "}
          <a href="mailto:support@wavlabs.dev" className="text-ocean-bright underline underline-offset-2">
            support@wavlabs.dev
          </a>
          .
        </p>
      ) : (
        <Markdown source={body} />
      )}
    </article>
  );
}
