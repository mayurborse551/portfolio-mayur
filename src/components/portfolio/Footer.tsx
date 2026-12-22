import { navItems } from "@/data/navigation";
import { profile } from "@/data/profile";

import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto w-full max-w-6xl px-6 py-14 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-xl font-medium tracking-tight">{profile.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">{profile.role}</p>
            <SocialLinks className="mt-6" />
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-teal"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 font-detail text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>Designed &amp; Developed with care</p>
        </div>
      </div>
    </footer>
  );
}
