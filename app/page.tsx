import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";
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
              alt="JUNKABOO: a small robot stands in a clean town square at night, with a lighthouse behind it"
              width={1920}
              height={1080}
              preload
            />
            <CardHeader className="gap-3">
              <CardTitle>
                <h2 className="text-4xl decoration-2 underline-offset-4 group-hover:underline">JUNKABOO</h2>
              </CardTitle>
              <Badge variant="secondary">Coming soon to iPhone and iPad</Badge>
            </CardHeader>
          </Card>
        </Link>
      </main>
      <SiteFooter links={[{ label: "fennoko.com", href: "https://fennoko.com" }]} />
    </>
  );
}
