export default function TextLayout({ children }: { children: React.ReactNode }) {
  return (
    <article className="max-w-176 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:decoration-2 [&_h1]:text-[clamp(2.25rem,6vw,3.25rem)] [&_h2]:mt-11 [&_h2]:text-[1.625rem] [&_p]:mt-3.5 [&_ul]:mt-3.5 [&_ul]:list-disc [&_ul]:pl-5">
      {children}
    </article>
  );
}
