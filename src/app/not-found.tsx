import Image from "next/image";
import Link from "next/link";
import BlogShell from "@/components/blog-shell";
import { DogButton } from "@/components/mascot";

export const metadata = { title: "404 · The dog ate this page" };

export default function NotFound() {
  return (
    <BlogShell>
      <div className="blog-column blog-index text-center">
        <DogButton
          action="walk"
          label="Say walk to the suspect"
          className="mx-auto block"
        >
          <Image
            alt="A guilty-looking puppy with a mouthful of torn paper"
            src="/dog/missing.webp"
            width={212}
            height={212}
            priority
            unoptimized
          />
        </DogButton>
        <p className="mt-5 font-mono text-xs text-link">404 · Page missing</p>
        <h1 className="mt-4 text-balance font-serif text-4xl font-medium tracking-tight sm:text-5xl">
          The dog ate this page.
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-balance leading-7 text-muted-foreground">
          The only witness has declined to comment until someone says “walk.”
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-6 text-sm font-medium text-link underline-offset-4 [&_a:hover]:underline">
          <Link href="/">← Back home</Link>
          <Link href="/en/posts">Read what survived →</Link>
        </div>
      </div>
    </BlogShell>
  );
}
