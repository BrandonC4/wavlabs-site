/**
 * Apple App Site Association for l8r.wavlabs.dev.
 *
 * `webcredentials` links the l8r iOS app to this domain, so iOS Passwords
 * can suggest a strong password at signup, save it, and autofill it at
 * sign-in. The app side is `webcredentials:l8r.wavlabs.dev` in
 * Runner.entitlements. Served as a route (not a public/ file) so it goes
 * out as application/json, with no extension and no redirect, as Apple
 * requires.
 */
export const dynamic = "force-static";

const association = {
  webcredentials: {
    apps: ["9LUCG9QXYB.com.wavlabs.l8r"],
  },
};

export function GET() {
  return Response.json(association);
}
