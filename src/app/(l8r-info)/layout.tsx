import { L8rFooter, L8rNav } from "../components/L8rChrome";

// Support and policy pages belong to the l8r brand: same header,
// footer and lantern palette as the product landing.
export default function L8rInfoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-l8r flex min-h-screen flex-col">
      <L8rNav />
      <main className="flex-1">{children}</main>
      <L8rFooter />
    </div>
  );
}
