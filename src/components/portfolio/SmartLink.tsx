import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SmartLinkProps = {
  /** Empty string means the real address has not been added yet. */
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
};

/**
 * A link that opens in a new tab. While its address is still empty it stays visible
 * but inactive, so the layout is complete before real links are added.
 */
export function SmartLink({ href, children, className, label }: SmartLinkProps) {
  const labelProps = label ? { "aria-label": label } : {};
  if (!href) {
    return (
      <a
        role="link"
        aria-disabled="true"
        title="Link to be added"
        className={cn(className, "cursor-default")}
        {...labelProps}
      >
        {children}
      </a>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={className}
      {...labelProps}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {children}
    </a>
  );
}
