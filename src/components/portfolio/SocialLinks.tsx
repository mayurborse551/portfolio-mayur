import { Github, Linkedin } from "lucide-react";

import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

import { SmartLink } from "./SmartLink";

const socials = [
  { id: "github", label: "GitHub", href: profile.socials.github, Icon: Github },
  { id: "linkedin", label: "LinkedIn", href: profile.socials.linkedin, Icon: Linkedin },
] as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socials
        .filter(({ href }) => Boolean(href))
        .map(({ id, label, href, Icon }) => (
          <li key={id}>
            <SmartLink
              href={href}
              label={label}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/60 hover:text-teal"
            >
              <Icon className="size-[18px]" aria-hidden="true" />
            </SmartLink>
          </li>
        ))}
    </ul>
  );
}
