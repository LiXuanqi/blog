import Link from "next/link";
import Hero from "@/components/hero";
import { DogButton } from "@/components/mascot";

export const metadata = { title: "Uses · Xuanqi Li" };

export default function Uses() {
  return (
    <div className="blog-column blog-index">
      <Hero
        title="What I use"
        content="A peek under the hood of this little corner of the internet."
      />
      <dl className="divide-y divide-border [&_div]:grid [&_div]:gap-2 [&_div]:py-6 sm:[&_div]:grid-cols-[10rem_1fr] [&_dt]:font-serif [&_dt]:text-xl [&_dd]:leading-7 [&_dd]:text-muted-foreground">
        <div>
          <dt>Writing</dt>
          <dd>
            Markdown files, compiled into the pages you’re reading with Next.js
            and MDX.
          </dd>
        </div>
        <div>
          <dt>Typography</dt>
          <dd>
            Newsreader for headlines, Geist for the body, and{" "}
            <span className="font-mono text-sm">Geist Mono</span> for the bits
            that need to line up.
          </dd>
        </div>
        <div>
          <dt>Git</dt>
          <dd>
            <Link className="text-link hover:underline" href="/projects">
              xgit
            </Link>
            , a Rust CLI I built for switching branches, checking pull requests,
            and drafting commits.
          </dd>
        </div>
        <div>
          <dt>Code review</dt>
          <dd>
            <DogButton className="text-link hover:underline">
              One very good dog.
            </DogButton>{" "}
            Works for biscuits. Occasionally approves changes with a paw on the
            keyboard.
          </dd>
        </div>
      </dl>
    </div>
  );
}
