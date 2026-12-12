import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.95rem] font-medium transition-[background-color,color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-mist text-ink hover:bg-white hover:shadow-[0_0_0_6px_rgb(139_108_255_/_0.25),0_10px_40px_-8px_rgb(46_139_255_/_0.6)]",
  ghost:
    "border border-line text-mist hover:border-white/25 hover:bg-white/[0.04]",
};

export function buttonClasses(variant: Variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  icon?: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  icon,
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
      {icon}
    </Link>
  );
}
