export function Card({
  title,
  children,
  className = "",
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 ${className}`}
    >
      {title && (
        <h2 className="mb-4 text-lg font-semibold text-white">{title}</h2>
      )}
      {children}
    </section>
  );
}
