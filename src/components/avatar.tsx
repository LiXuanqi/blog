"use client";

import { useState } from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site-config";

export function Avatar() {
  const [sketch, setSketch] = useState(false);
  return (
    <button
      type="button"
      className="size-13 shrink-0 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:size-18"
      title="Flip the portrait"
      aria-label="Show the original portrait sketch"
      aria-pressed={sketch}
      onClick={() => setSketch(!sketch)}
    >
      <Image
        src={sketch ? "/home-logo.png" : SITE_CONFIG.assets.profileImage}
        alt=""
        width={72}
        height={72}
        sizes="(min-width: 640px) 72px, 52px"
        className="size-full rounded-2xl object-cover"
        priority
      />
    </button>
  );
}
