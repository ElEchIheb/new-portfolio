import type { FocusEventHandler, ReactNode } from "react";

interface Props {
  href: string;
  /** Read by screen readers after the link text. */
  hint: string;
  className?: string;
  cursor?: string;
  onFocus?: FocusEventHandler<HTMLAnchorElement>;
  children: ReactNode;
}

export function ExternalLink({ href, hint, className, cursor, onFocus, children }: Props) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" data-cursor={cursor} onFocus={onFocus}>
      {children}
      <span className="sr-only"> ({hint})</span>
    </a>
  );
}
