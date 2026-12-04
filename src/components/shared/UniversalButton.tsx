import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface UniversalButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  showArrow?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export default function UniversalButton({
  children,
  href,
  variant = "primary",
  showArrow = false,
  onClick,
  type = "button",
}: UniversalButtonProps) {
  const className = `universal-button universal-button-${variant}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ArrowUpRight size={17} />}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
    >
      {content}
    </button>
  );
}