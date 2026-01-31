export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-[var(--card-border)] bg-[var(--card)]">
      <div className="px-4 py-3">
        <a
          href="/"
          className="text-sm text-[var(--primary)] font-medium hover:underline"
        >
          ← Back to App
        </a>
      </div>
      {children}
    </div>
  );
}
