import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "About Us", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Team", href: "#team" },
  { label: "Centre & Labs", href: "#centre-labs" },
  { label: "Contact Us", href: "#contact" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3">
        <a href="#home" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
            E
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">EIDC</div>
            <div className="text-xs text-muted-foreground">Rajalakshmi REC</div>
          </div>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Button key={link.href} variant="ghost" size="sm" asChild>
              <a href={link.href}>{link.label}</a>
            </Button>
          ))}
        </div>
      </nav>
    </header>
  );
}
