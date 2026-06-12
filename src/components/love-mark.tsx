import { cn } from "@/lib/utils";

type LoveMarkSize = "sm" | "md" | "lg";

const sizeClasses: Record<
  LoveMarkSize,
  {
    icon: string;
    root: string;
    text: string;
  }
> = {
  sm: {
    root: "gap-2",
    icon: "h-[1.05em] w-[0.62em]",
    text: "text-[0.98rem] sm:text-[1.04rem]"
  },
  md: {
    root: "gap-2.5",
    icon: "h-[1.08em] w-[0.64em]",
    text: "text-[1.22rem] sm:text-[1.34rem]"
  },
  lg: {
    root: "gap-4",
    icon: "h-[1.04em] w-[0.6em]",
    text: "text-[clamp(2.6rem,7vw,5.8rem)]"
  }
};

export function LoveMark({
  className,
  size = "md"
}: {
  className?: string;
  size?: LoveMarkSize;
}) {
  const classes = sizeClasses[size];

  return (
    <span
      aria-label="loveFlix"
      className={cn("inline-flex items-center select-none", classes.root, className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative shrink-0 overflow-hidden rounded-[0.34em] bg-[linear-gradient(180deg,#ff7287_0%,#e50914_42%,#870510_100%)] shadow-[0_12px_30px_rgba(229,9,20,0.32)]",
          classes.icon
        )}
      >
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.34),transparent_34%),linear-gradient(115deg,transparent_28%,rgba(255,255,255,0.12)_44%,transparent_60%)]" />
        <span className="absolute inset-y-[12%] left-[20%] w-[20%] rounded-full bg-white/24" />
        <span className="absolute inset-y-[14%] right-[16%] w-[30%] -skew-x-[18deg] bg-black/14" />
        <span className="absolute inset-x-[28%] bottom-[14%] h-[20%] rounded-full bg-black/14" />
      </span>

      <span
        className={cn(
          "font-black tracking-[-0.1em] text-[#e50914] drop-shadow-[0_10px_24px_rgba(229,9,20,0.2)]",
          classes.text
        )}
        style={{ fontFamily: "var(--font-netflix)" }}
      >
        loveFlix
      </span>
    </span>
  );
}
