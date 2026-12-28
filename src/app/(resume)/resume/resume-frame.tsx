import Link from "next/link";
import { ArrowLeft, Download, FileText, Monitor, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { html } from "@/generated/resume/resume";
import "@/generated/resume/resume.css";
import "./screen.css";

export function ResumeFrame({ children }: { children?: React.ReactNode }) {
  const web = Boolean(children);
  return (
    <>
      <nav
        aria-label="Resume actions"
        className="flex flex-wrap items-center justify-between gap-y-3 border-b py-4 sm:py-6 print:hidden"
      >
        <Link
          href="/"
          aria-label="Back to Home"
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-link"
        >
          <ArrowLeft size={16} aria-hidden /> Home
        </Link>
        <div className="order-last flex w-full rounded-lg bg-muted p-1 sm:order-none sm:w-auto">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="flex-1 aria-[current]:bg-background aria-[current]:shadow-sm"
          >
            <Link href="/resume" aria-current={web ? "page" : undefined}>
              <Monitor aria-hidden />
              Web
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="flex-1 aria-[current]:bg-background aria-[current]:shadow-sm"
          >
            <Link href="/resume/print" aria-current={!web ? "page" : undefined}>
              <Printer aria-hidden />
              Print
            </Link>
          </Button>
        </div>
        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="sm">
            <a href="/resume.pdf" target="_blank" rel="noopener">
              <FileText aria-hidden />
              View PDF
            </a>
          </Button>
          <Button asChild size="sm">
            <a href="/resume.pdf" download>
              <Download aria-hidden />
              Download PDF
            </a>
          </Button>
        </div>
      </nav>
      {web && <div className="print:hidden">{children}</div>}
      {/* Use the same SDK document for browser printing from either route. */}
      <div
        className={
          web
            ? "hidden print:block"
            : "mt-6 bg-white px-5 py-8 text-black shadow-md [color-scheme:light] sm:px-9 print:m-0 print:p-0 print:shadow-none"
        }
      >
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      <footer className="mt-10 border-t pt-5 text-sm text-link print:hidden">
        <Link href="/" className="hover:underline">
          Read my blog
        </Link>
      </footer>
    </>
  );
}
