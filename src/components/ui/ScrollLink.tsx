"use client";

import { scrollToId } from "@/lib/scroll";

/** An ordinary anchor (works without JavaScript) that scrolls with the site's smooth GSAP scroll. */
export default function ScrollLink({
  to,
  children,
  onNavigate,
  ...rest
}: { to: string; children: React.ReactNode; onNavigate?: () => void } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return (
    <a
      {...rest}
      href={`#${to}`}
      onClick={(e) => {
        e.preventDefault();
        onNavigate?.();
        scrollToId(to);
      }}
    >
      {children}
    </a>
  );
}
