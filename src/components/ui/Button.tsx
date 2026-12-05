import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * One primary button per screen, in the accent. "dark" is the same role on an
 * orange chapter, where the accent is the ground. Everything else is secondary
 * or a link. Both primaries carry data-primary, which the bar's own "Try free"
 * watches so it can step down while one of them is on screen (see Nav).
 */
type Variant = "primary" | "dark" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-[#121212] hover:bg-[#f08a32]",
  dark: "bg-foreground text-white hover:bg-[#2b2b2b]",
  secondary: "bg-paper text-foreground hover:bg-paper-2",
  ghost: "text-foreground hover:bg-paper",
};

export default function Button({
  href,
  onClick,
  children,
  variant = "primary",
  className,
  type = "button",
  disabled,
  external,
}: {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  external?: boolean;
}) {
  const primary = variant === "primary" || variant === "dark" ? { "data-primary": "" } : {};
  const cls = cn(
    // .press (globals.css) is the house press and hover: down on the press, a
    // short spring back, a 1px lift under a mouse.
    "press inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[16px] font-medium disabled:opacity-60",
    styles[variant],
    className,
  );

  if (href) {
    // A same-page anchor ("#try") must be a plain <a>. next/link resolves a bare
    // hash RELATIVE TO THE CURRENT URL, so once you are at "/#try" another click
    // lands on "/#try#try". A plain anchor is what a hash link wants anyway.
    if (href.startsWith("#") || external) {
      return (
        <a
          href={href}
          className={cls}
          {...primary}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...primary}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled} {...primary}>
      {children}
    </button>
  );
}
