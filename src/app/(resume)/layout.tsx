export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto max-w-[54rem] px-5 pb-16 sm:px-8 print:max-w-none print:p-0">
      {children}
    </main>
  );
}
