"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog } from "radix-ui";
import { ArrowUpRight, MessageCircle, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type XWindow = Window & {
  twttr?: {
    widgets: {
      createTweet: (
        id: string,
        target: HTMLElement,
        options: { conversation: string; dnt: boolean; align: string },
      ) => Promise<HTMLElement | undefined>;
    };
  };
};

let widgetScript: Promise<void> | undefined;

function loadWidgets() {
  return (widgetScript ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.onload = () => resolve();
    script.onerror = () => {
      widgetScript = undefined;
      script.remove();
      reject(new Error("X widget unavailable"));
    };
    document.head.append(script);
  }));
}

function Embed({ id }: { id: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    let active = true;
    const timeout = setTimeout(() => setStatus("error"), 12000);
    async function embed() {
      try {
        await loadWidgets();
        if (!active || !host.current) return;
        const post = await (window as XWindow).twttr?.widgets.createTweet(
          id,
          host.current,
          {
            conversation: "none",
            dnt: true,
            align: "center",
          },
        );
        if (active) setStatus(post ? "ready" : "error");
      } catch {
        if (active) setStatus("error");
      } finally {
        clearTimeout(timeout);
      }
    }
    void embed();
    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [id]);

  return (
    <>
      {status !== "ready" && (
        <p
          role="status"
          className="py-8 text-center text-sm text-muted-foreground"
        >
          {status === "error"
            ? "Preview unavailable. Open the post on X to view it."
            : "Loading post from X…"}
        </p>
      )}
      <div ref={host} className="[&_iframe]:max-w-full" />
    </>
  );
}

type XPostProps = {
  id: string;
  url: string;
  title: string;
  source: string;
  description?: string;
  duration?: string;
};

export function XPost({
  id,
  url,
  title,
  source,
  description,
  duration,
}: XPostProps) {
  const Icon = duration ? Play : MessageCircle;
  return (
    <Dialog.Root>
      <Dialog.Trigger className="group flex h-full w-full cursor-pointer items-center gap-3 rounded-xl border bg-card p-3 text-left transition-colors hover:border-link/40 hover:bg-muted focus-visible:outline-link">
        <span className="rounded-full bg-muted p-2 text-link group-hover:bg-background">
          <Icon
            size={16}
            fill={duration ? "currentColor" : "none"}
            aria-hidden
          />
        </span>
        <span>
          <span className="block text-xs leading-5 text-muted-foreground">
            {source} ·{" "}
            {duration ? `Watch video · ${duration}` : "Read post on X"}
          </span>
          <span className="mt-1 block text-sm font-semibold group-hover:text-link">
            {title}
          </span>
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/50 print:hidden" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[92dvh] w-[min(95vw,37rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-background shadow-xl print:hidden">
          <div className="flex items-center gap-2 border-b px-4 py-3">
            <Dialog.Title className="flex-1 text-sm font-semibold">
              {title}
            </Dialog.Title>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-link hover:underline"
            >
              Open on X <ArrowUpRight size={14} aria-hidden />
            </a>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon-sm" aria-label="Close preview">
                <X aria-hidden />
              </Button>
            </Dialog.Close>
          </div>
          <div className="overflow-y-auto overscroll-contain px-2 sm:px-5">
            <Dialog.Description className="sr-only">
              {description || `Post by ${source}`}
            </Dialog.Description>
            <Embed id={id} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
