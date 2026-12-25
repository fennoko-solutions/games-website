import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "JUNKABOO",
  description: "Small bot. Big mess. One small robot, one hammer and a harbour town buried in junk.",
};

const SCREENSHOTS = [
  { file: "smash.webp", alt: "Smash everything. One thumb. One hammer." },
  { file: "towers.webp", alt: "Topple towers. Break one side. Stand back." },
  { file: "relics.webp", alt: "Dig up relics. Every relic makes you stronger." },
  { file: "puzzles.webp", alt: "Crack the lockers. 4 kinds of puzzle. No timer." },
  { file: "crew.webp", alt: "Build your crew. Bots that smash, haul and dig." },
  { file: "before-after.webp", alt: "Bring it back to life. Clean every last corner." },
];

export default function Junkaboo() {
  return (
    <>
      <Image
        src="/junkaboo/images/title.webp"
        alt="JUNKABOO. Small bot. Big mess."
        width={1920}
        height={1080}
        preload
        className="w-full rounded-xl"
      />
      <div className="mt-10 mb-14 grid gap-x-16 gap-y-5 md:grid-cols-[1fr_1.3fr]">
        <h1 className="text-[clamp(2.5rem,6vw,3.75rem)]">Everyone left. Puddle stayed.</h1>
        <div>
          <p className="max-w-152">
            One small robot, one hammer and a harbour town buried in junk. Smash it, haul it away, build a crew and
            bring the town back to life.
          </p>
          <Badge variant="secondary" className="mt-4">
            Coming soon to iPhone and iPad
          </Badge>
        </div>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(10rem,40vw),1fr))] gap-4">
        {SCREENSHOTS.map(({ file, alt }) => (
          <li key={file}>
            <Image src={`/junkaboo/images/${file}`} alt={alt} width={600} height={1305} className="w-full rounded-xl" />
          </li>
        ))}
      </ul>
    </>
  );
}
