import Link from "next/link";

/** Four-pixel mark: three violet cells and one electric cell knocked out of line. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <rect x="2" y="2" width="9" height="9" rx="1.5" fill="#8b6cff" />
      <rect x="2" y="13" width="9" height="9" rx="1.5" fill="#8b6cff" />
      <rect x="13" y="13" width="9" height="9" rx="1.5" fill="#8b6cff" opacity=".55" />
      <rect x="14.5" y="0.5" width="9" height="9" rx="1.5" fill="#2e8bff" />
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 rounded-md"
      aria-label="Pixora, home"
    >
      <LogoMark className="size-6 transition-transform duration-500 ease-out-expo group-hover:rotate-90" />
      <span className="font-display text-xl font-semibold tracking-[-0.03em]">
        pixora
      </span>
    </Link>
  );
}
