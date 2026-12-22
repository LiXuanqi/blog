"use client";

import React, { useEffect, useState, useRef } from "react";
import { Copy, Check, WrapText } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CodeBlockProps {
  children: React.ReactNode;
  className?: string;
  locale?: string;
  [key: string]: unknown;
}

export function CodeBlock({
  children,
  className = "",
  locale = "en",
  ...props
}: CodeBlockProps) {
  const chinese = locale === "zh";
  const copyLabel = chinese ? "复制代码" : "Copy code";
  const copiedLabel = chinese ? "已复制" : "Copied";
  const wrapLabel = chinese ? "自动换行" : "Wrap lines";
  const [wrapped, setWrapped] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const [status, setStatus] = useState("");
  const preRef = useRef<HTMLPreElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const pre = preRef.current;
    if (!pre || wrapped) return;
    const measure = () => setOverflowing(pre.scrollWidth > pre.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(pre);
    document.fonts.addEventListener("loadingdone", measure);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, [wrapped, children]);

  const language =
    typeof props["data-language"] === "string"
      ? props["data-language"]
      : React.Children.toArray(children).reduce<string>((label, child) => {
          if (!React.isValidElement<{ className?: string }>(child))
            return label;
          return (
            child.props.className?.match(/language-([\w+-]+)/)?.[1] ?? label
          );
        }, "Code");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preRef.current?.textContent ?? "");
      setStatus(copiedLabel);
    } catch {
      setStatus(
        chinese
          ? "复制失败，请手动选择代码。"
          : "Copy failed. Select the code to copy it.",
      );
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 3000);
  };

  return (
    <div className="relative my-5 -mx-3 rounded-lg bg-code-block pr-9 md:-mx-6">
      <Button
        size="icon"
        variant="ghost"
        className="absolute right-1 top-1 size-8 text-code-button-foreground hover:bg-code-button-hover"
        onClick={handleCopy}
        aria-label={copyLabel}
        title={copyLabel}
      >
        {status === copiedLabel ? (
          <Check className="h-3.5 w-3.5" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </Button>
      {(wrapped || overflowing) && (
        <Button
          size="icon"
          variant="ghost"
          aria-label={wrapLabel}
          aria-pressed={wrapped}
          title={wrapLabel}
          onClick={() => setWrapped(!wrapped)}
          className="absolute right-1 top-9 size-8 text-code-button-foreground hover:bg-code-button-hover aria-pressed:bg-code-button-hover"
        >
          <WrapText className="size-4" />
        </Button>
      )}
      <span role="status" className="sr-only">
        {status}
      </span>
      <pre
        {...props}
        ref={preRef}
        tabIndex={0}
        aria-label={
          language === "Code"
            ? chinese
              ? "代码块"
              : "Code block"
            : `${language} ${chinese ? "代码" : "code"}`
        }
        data-wrapped={wrapped}
        className={`code-scroll overflow-x-auto rounded-lg py-4 pl-3 pr-1 ${wrapped || overflowing ? "min-h-18" : ""} text-sm sm:text-[15px] leading-6 font-mono focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring ${className}`}
      >
        {children}
      </pre>
    </div>
  );
}
