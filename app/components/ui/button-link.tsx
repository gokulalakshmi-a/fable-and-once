import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  variant?: "dark" | "light";
  className?: string;
  /** Decorative node rendered before the label (e.g. the play badge). */
  leading?: ReactNode;
  /** Decorative glyph rendered after the label (e.g. an arrow). */
  trailing?: string;
  children: ReactNode;
};

export default function ButtonLink({
  href,
  variant = "dark",
  className,
  leading,
  trailing,
  children,
}: ButtonLinkProps) {
  const classes = ["fo-btn", `fo-btn-${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <a href={href} className={classes}>
      {leading}
      {children}
      {trailing && <span aria-hidden>{trailing}</span>}
    </a>
  );
}
