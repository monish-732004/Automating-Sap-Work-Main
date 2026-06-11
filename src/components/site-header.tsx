import { Link } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import ajalabsLogo from "../../ajalabs_ai_logo.jpg";

export function SiteHeader() {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src={ajalabsLogo} alt="AjaLabs AI logo" className="h-9 w-9 object-contain" />
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">SAP Data Navigator</div>
            <div className="text-[11px] text-muted-foreground">Extraction · Integration · Analytics</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-sm">
          {[
            { to: "/", label: "Methods" },
            { to: "/compare", label: "Compare" },
            { to: "/decide", label: "Decide" },
            { to: "/learn", label: "Learn" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "bg-secondary text-foreground" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground hover:bg-secondary/60" }}
              className="px-3 py-1.5 rounded-md font-medium transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
    </header>
  );
}
