import { readFileSync } from "node:fs";
import { join } from "node:path";

export const REL8_URL = "https://rel8.wavlabs.dev";

// Values for the placeholders in the rel8 legal drafts. `null` means the
// founder still has to decide it: development shows it highlighted, and
// production holds the document back (see rel8Legal).
const VALUES: Record<string, string | null> = {
  "[LEGAL ENTITY]": "Wav Labs",
  "[CONTACT EMAIL]": "support@wavlabs.dev",
  "[SAFETY EMAIL]": "support@wavlabs.dev",
  "[PRIVACY EMAIL]": "support@wavlabs.dev",
  "[WEB DELETION URL]": `${REL8_URL}/delete-account`,
  "[URL]": `${REL8_URL}/support#law-enforcement`,
  "[ADDRESS]": null,
  "[EFFECTIVE DATE]": null,
  "[GOVERNING LAW]": null,
  "[VENUE]": null,
  "[AMOUNT]": null,
  "[RETENTION PERIOD]": null,
  "[BACKUP PERIOD]": null,
  "[ADD: email delivery provider, error reporting, hosting region]": null,
};

export type Rel8Doc = "PRIVACY_POLICY" | "TERMS_OF_USE" | "COMMUNITY_GUIDELINES";

/**
 * The document with known placeholders filled. `pending` lists any still
 * unfilled. In production the page then shows a "being finalized" notice
 * instead of the text, so a half-filled policy never goes live, and the
 * rest of the site can still deploy.
 */
export function rel8Legal(doc: Rel8Doc): { title: string; body: string; pending: string[] } {
  let src = readFileSync(join(process.cwd(), "src/content/rel8", `${doc}.md`), "utf8");
  const title = src.match(/^#\s+(.*)$/m)?.[1] ?? doc;
  src = src
    .replace(/^#\s+.*$/m, "") // the page renders the title itself
    .replace(/^>\s*\*\*DRAFT[^\n]*\n?/m, ""); // internal note for the founder
  for (const [k, v] of Object.entries(VALUES)) if (v !== null) src = src.split(k).join(v);
  const pending = [...new Set(src.match(/\[(?:[A-Z][A-Z0-9 _/]*|ADD:[^\]]*)\]/g) ?? [])];
  return { title, body: src.trim(), pending };
}

export const hidePending = process.env.NODE_ENV === "production";
