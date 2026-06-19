import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "glass flex flex-col p-6 transition-colors duration-300 hover:border-white/15",
        className
      )}
    >
      {children}
    </div>
  );
}
