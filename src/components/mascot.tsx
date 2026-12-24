"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Bone, Heart, PawPrint, X } from "lucide-react";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/button";
import styles from "./mascot.module.css";

type Action = "pet" | "treat" | "walk";
type Pose = "work" | "writing" | "projects" | "links" | "joy" | "treat";

const replies = {
  walk: ["I can explain. Let’s talk on the walk."],
  pet: [
    "Tail wagging. All checks passed.",
    "One more scratch behind the ears?",
    "You’ve been promoted to Senior Petting Engineer.",
    "I’ve approved your pull request. What was in it?",
    "Please keep this meeting on the calendar.",
  ],
  treat: [
    "Treat accepted. No crumbs left in the cache.",
    "Saving this one for later. Just kidding.",
    "I’d like to renegotiate my compensation.",
    "That was my last one. Probably.",
  ],
};

function pagePose(path: string): Pose {
  if (path.startsWith("/projects")) return "projects";
  if (path.startsWith("/links")) return "links";
  if (/^\/(en|zh)\/posts(\/|$)/.test(path)) return "writing";
  return "work";
}

function Portrait({
  pose,
  resting = false,
}: {
  pose: Pose;
  resting?: boolean;
}) {
  return (
    <>
      <Image
        src={`/dog/${pose}.webp`}
        width={168}
        height={168}
        sizes="168px"
        alt=""
        unoptimized
        className={
          resting
            ? "size-full object-contain dark:hidden"
            : "size-full object-contain"
        }
      />
      {resting && (
        <Image
          src="/dog/sleep.webp"
          width={168}
          height={168}
          alt=""
          unoptimized
          className="hidden size-full object-contain dark:block"
        />
      )}
    </>
  );
}

const MeetDog = createContext<(action?: Action) => void>(() => {});

export function MascotProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [reaction, setReaction] = useState<Action>();
  const [counts, setCounts] = useState({ pet: 0, treat: 0, walk: 0 });
  const pathname = usePathname();
  const pose = pagePose(pathname);

  function meet(action?: Action) {
    setReaction(action);
    if (action)
      setCounts((previous) => ({
        ...previous,
        [action]: previous[action] + 1,
      }));
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  return (
    <MeetDog.Provider value={meet}>
      {children}
      <dialog
        key={pathname}
        ref={dialog}
        aria-labelledby="dog-title"
        aria-describedby="dog-description"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className={`${styles.profile} m-auto max-h-[90dvh] w-[min(25rem,92vw)] max-w-none rounded-2xl border border-border bg-background text-foreground shadow-xl backdrop:bg-foreground/20 dark:backdrop:bg-background/70 backdrop:backdrop-blur-sm`}
      >
        <div className="relative px-5 pt-6 pb-7 text-center sm:px-8">
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <PawPrint size={15} className="text-link" aria-hidden /> Employee №
            02
          </div>
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label="Close profile"
            className="absolute top-2.5 right-2.5 rounded-full"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden />
          </Button>
          <button
            type="button"
            aria-label="Scratch behind the ears"
            onClick={() => meet("pet")}
            className="relative mx-auto mt-3 block size-40 max-[360px]:size-32 cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Portrait
              pose={reaction === "treat" ? "treat" : reaction ? "joy" : pose}
              resting={!reaction}
            />
            {reaction && (
              <span
                key={counts.pet + counts.treat + counts.walk}
                className={styles.hearts}
                aria-hidden
              >
                <Heart fill="currentColor" size={19} />
                <Heart fill="currentColor" size={12} />
                <Heart fill="currentColor" size={16} />
              </span>
            )}
          </button>
          <h2
            id="dog-title"
            className="mt-2 font-serif text-[clamp(1.4rem,7.2vw,1.7rem)] leading-tight font-semibold tracking-tight"
          >
            Chief Barketing Officer
          </h2>
          <p
            id="dog-description"
            className="mx-auto mt-2 max-w-72 text-sm leading-6 text-muted-foreground"
          >
            I review every pull request and take Xuanqi out for regular walks.
          </p>
          <div
            role="status"
            className="my-5 grid min-h-17 place-items-center text-balance border-y border-dashed border-border py-3 font-serif text-lg leading-5"
          >
            {reaction ? (
              replies[reaction][
                (counts[reaction] - 1) % replies[reaction].length
              ]
            ) : (
              <>
                <span className="dark:hidden">
                  Favorite command:{" "}
                  <code className="whitespace-nowrap">git fetch</code>.
                </span>
                <span className="hidden dark:inline">
                  On call. Mostly asleep.
                </span>
              </>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button
              className="h-11 cursor-pointer rounded-full"
              onClick={() => meet("pet")}
            >
              <Heart aria-hidden /> Pet me
            </Button>
            <Button
              variant="outline"
              className="h-11 cursor-pointer rounded-full"
              onClick={() => meet("treat")}
            >
              <Bone aria-hidden /> Give a treat
            </Button>
          </div>
        </div>
      </dialog>
    </MeetDog.Provider>
  );
}

export function DogButton({
  children,
  className,
  action,
  label,
}: {
  children: ReactNode;
  className?: string;
  action?: Action;
  label?: string;
}) {
  const open = useContext(MeetDog);
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${className ?? ""}`}
      aria-label={label}
      title={label}
      aria-haspopup="dialog"
      onClick={() => open(action)}
    >
      {children}
    </button>
  );
}

export function NavDog() {
  const pose = pagePose(usePathname());
  return (
    <DogButton
      label="Meet the Chief Barketing Officer"
      className="size-11 p-0.5 motion-safe:transition-transform motion-safe:hover:-rotate-6 motion-safe:hover:scale-110"
    >
      <Portrait pose={pose} resting />
    </DogButton>
  );
}

export function DeskDog() {
  return (
    <DogButton
      label="Pet the reviewer"
      action="pet"
      className="w-20 [&_img]:translate-y-[9%] dark:[&_img]:translate-y-[23%] motion-safe:transition-transform motion-safe:hover:-rotate-6"
    >
      <Portrait pose="joy" resting />
    </DogButton>
  );
}
