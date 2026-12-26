import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <>
      <main className="flex-1 pb-20">
        <h1 className="sr-only">Fennoko Games</h1>
        <Link href="/junkaboo/" className="group block rounded-xl">
          <Card className="[--card-spacing:--spacing(6)]">
            <Image
              src="/junkaboo/images/title.webp"
              alt="JUNKABOO: a small robot holds up its hammer in front of a town buried in junk"
              width={1920}
              height={1080}
              preload
            />
            <CardHeader>
              <CardTitle>
                <h2 className="text-4xl decoration-2 underline-offset-4 group-hover:underline">JUNKABOO</h2>
              </CardTitle>
            </CardHeader>
          </Card>
        </Link>
      </main>
      <SiteFooter links={[{ label: "fennoko.com", href: "https://fennoko.com" }]} />
    </>
  );
}
