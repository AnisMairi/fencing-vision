import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  target?: string;
  rel?: string;
}

export default function Button({ children, href, variant = "primary", onClick, type, className = "", target, rel }: ButtonProps) {
  const baseClasses = "rounded-full px-6 py-3 text-sm font-semibold transition-all";
  const primaryClasses = "bg-[#00d4ff] text-black hover:bg-[#00b8e6] hover:shadow-lg hover:shadow-[#00d4ff]/20";
  const secondaryClasses = "border-2 border-[#00d4ff] text-[#00d4ff] hover:bg-[#00d4ff]/10";

  const classes = `${baseClasses} ${variant === "primary" ? primaryClasses : secondaryClasses} ${className}`;

  if (href) {
    // Use regular <a> tag for external links
    if (href.startsWith("http") || target || rel) {
      return (
        <a href={href} target={target} rel={rel} className={classes}>
          {children}
        </a>
      );
    }
    // Use Next.js Link for internal links
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type || "button"} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

