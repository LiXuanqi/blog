import Link from "next/link";
import { Coffee } from "lucide-react";
import { CoffeeCounter } from "./coffee-counter";

export const metadata = { title: "Coffee break · Xuanqi Li" };

export default function CoffeeBreak() {
  return (
    <div className="blog-column blog-index space-y-6 text-center">
      <Coffee
        className="mx-auto mt-6 size-12 text-link"
        strokeWidth={1.3}
        aria-hidden
      />
      <h1 className="font-serif text-4xl font-medium tracking-tight">
        Coffee break
      </h1>
      <CoffeeCounter />
      <div>
        <Link className="text-sm text-link hover:underline" href="/#desk">
          ← Back to the desk
        </Link>
      </div>
    </div>
  );
}
