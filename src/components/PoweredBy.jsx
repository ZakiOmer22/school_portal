export default function PoweredBy() {
  return (
    <div className="mt-6 flex items-center justify-center gap-2 py-3 rounded-lg bg-[var(--color-card)] shadow-sm">
      <img src="/icon.png" alt="Logo" className="h-5 w-5" />
      <span className="text-xs text-[var(--color-text-secondary)]">
        Powered by{" "}
        <span className="font-semibold text-[var(--color-primary)]">
          eALIF Team
        </span>
      </span>
    </div>
  );
}
