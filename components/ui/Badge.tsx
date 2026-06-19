import { cn } from "@/lib/utils";

export function Badge({
  live,
  children,
  className,
}: {
  live?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-mist-strong",
        className
      )}
    >
      {live && (
        <span
          className="h-1.5 w-1.5 rounded-full bg-live animate-pulseLive shadow-[0_0_8px_rgba(34,211,168,0.8)]"
          aria-hidden
        />
      )}
      {children}
    </span>
  );
}
