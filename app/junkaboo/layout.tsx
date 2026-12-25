import { SiteFooter } from "@/components/site-footer";

const LINKS = [
  { label: "JUNKABOO", href: "/junkaboo/" },
  { label: "Privacy policy", href: "/junkaboo/privacy/" },
  { label: "Support", href: "/junkaboo/support/" },
];

export default function JunkabooLayout({ children }: LayoutProps<"/junkaboo">) {
  return (
    <>
      <main className="flex-1 pb-20">{children}</main>
      <SiteFooter links={LINKS} />
    </>
  );
}
