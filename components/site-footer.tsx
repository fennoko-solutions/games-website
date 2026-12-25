import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type FooterLink = { label: string; href: string };

export function SiteFooter({ links }: { links: FooterLink[] }) {
  return (
    <footer className="text-[0.9375rem] text-muted-foreground">
      <Separator />
      <div className="flex flex-wrap items-center gap-x-7 gap-y-2 py-7">
        <span className="mr-auto">© 2026 Fennoko Games</span>
        {links.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className={cn(buttonVariants({ variant: "link" }), "px-0 text-[0.9375rem] text-muted-foreground")}
          >
            {label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
