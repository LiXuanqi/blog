export default function Hero({
  title,
  content,
  action,
}: {
  title: string;
  content: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="mb-10 space-y-3 sm:mb-12">
      <div className="flex items-baseline justify-between gap-3">
        <h1 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
          {title}
          <span className="text-link" aria-hidden>
            .
          </span>
        </h1>
        {action}
      </div>
      <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        {content}
      </p>
    </header>
  );
}
