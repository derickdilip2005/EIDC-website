import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Team", href: "#team" },
  { label: "Centre & Labs", href: "#centre-labs" },
  { label: "Contact", href: "#contact" },
] as const;

const resources = [
  { label: "Startup Resources", href: "#" },
  { label: "Mentorship Program", href: "#" },
  { label: "Funding Opportunities", href: "#" },
  { label: "Workshops", href: "#" },
] as const;

const socials = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
] as const;

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-3 lg:col-span-2">
            <div className="text-base font-semibold text-primary">EIDC REC</div>
            <div className="text-sm text-muted-foreground">
              Entrepreneurship and Innovation Development Cell
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Quick Links</div>
            <div className="grid gap-2 text-sm text-muted-foreground">
              {quickLinks.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-foreground">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Resources</div>
            <div className="grid gap-2 text-sm text-muted-foreground">
              {resources.map((link) => (
                <a key={link.label} href={link.href} className="hover:text-foreground">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Newsletter</div>
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <Input placeholder="Email address" type="email" className="w-full" />
              <Button variant="secondary" type="button" className="w-full sm:w-auto">
                Subscribe
              </Button>
            </div>

            <div className="pt-4">
              <div className="text-sm font-semibold">Social Links</div>
              <div className="mt-2 grid gap-2 text-sm text-muted-foreground">
                {socials.map((link) => (
                  <a key={link.label} href={link.href} className="hover:text-foreground">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © 2024 Entrepreneurship and Innovation Development Cell – Rajalakshmi
          Engineering College. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
