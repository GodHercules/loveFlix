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
    icon: "h-[1.1em] w-[0.72em]",
    text: "text-[0.98rem] sm:text-[1.04rem]"
  },
  md: {
    root: "gap-2.5",
    icon: "h-[1.12em] w-[0.76em]",
    text: "text-[1.22rem] sm:text-[1.34rem]"
  },
  lg: {
    root: "gap-5",
    icon: "h-[4.8rem] w-[3.2rem] sm:h-[6.2rem] sm:w-[4.15rem]",
    text: "text-[clamp(2.2rem,5.2vw,5rem)]"
  }
};

export function LoveMark({
  className,
  size = "md",
  showWordmark = true
}: {
  className?: string;
  size?: LoveMarkSize;
  showWordmark?: boolean;
}) {
  const classes = sizeClasses[size];

  return (
    <span
      aria-label="LOVEFLIX"
      className={cn("inline-flex items-center select-none", classes.root, className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative shrink-0 overflow-hidden rounded-[0.28em] bg-[linear-gradient(180deg,#ff7c8e_0%,#e50914_42%,#870510_100%)] shadow-[0_12px_30px_rgba(229,9,20,0.32)]",
          classes.icon
        )}
      >
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.34),transparent_34%),linear-gradient(115deg,transparent_28%,rgba(255,255,255,0.12)_44%,transparent_60%)]" />
        <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.16)_100%)]" />
        <span className="absolute left-[22%] top-[11%] h-[74%] w-[18%] rounded-full bg-white/24" />
        <span className="absolute left-[22%] bottom-[12%] h-[18%] w-[54%] rounded-full bg-white/20" />
        <span className="absolute left-[40%] top-[13%] h-[74%] w-[17%] skew-x-[12deg] bg-black/12" />
      </span>

      {showWordmark ? (
        <span
          className={cn(
            "font-black uppercase tracking-[-0.1em] text-[#e50914] drop-shadow-[0_10px_24px_rgba(229,9,20,0.2)]",
            classes.text
          )}
          style={{ fontFamily: "var(--font-netflix)" }}
        >
          LOVEFLIX
        </span>
      ) : null}
    </span>
  );
}
