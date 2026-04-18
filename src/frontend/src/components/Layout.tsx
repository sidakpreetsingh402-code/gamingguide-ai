import { UpgradeModal } from "@/components/UpgradeModal";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bot,
  Crown,
  Gamepad2,
  LayoutDashboard,
  Menu,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";
import { Toaster } from "sonner";

const NAV_LINKS = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    ocid: "nav-dashboard",
  },
  { to: "/search", label: "Search", icon: Search, ocid: "nav-search" },
  {
    to: "/recommended",
    label: "For You",
    icon: Sparkles,
    ocid: "nav-recommended",
  },
  {
    to: "/ask",
    label: "Ask AI",
    icon: Bot,
    ocid: "nav-ask",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border backdrop-blur-sm"
        data-ocid="header"
      >
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-3">
          {/* Brand cluster: GamingGuide.ai logo + Caffeine AI link */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 group"
              data-ocid="header-logo"
              aria-label="GamingGuide.ai home"
            >
              <div className="w-7 h-7 rounded-md bg-primary/20 border border-primary/40 flex items-center justify-center glow-cyan">
                <Gamepad2 className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="font-display font-bold text-sm tracking-tight">
                <span className="text-glow-cyan">Gaming</span>
                <span className="text-foreground">Guide</span>
                <span className="text-glow-magenta">.ai</span>
              </span>
            </Link>

            {/* Divider */}
            <span className="text-border/80 text-xs select-none">·</span>

            {/* Caffeine AI link */}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-glow-magenta hover:opacity-80 transition-opacity font-mono tracking-tight"
              data-ocid="caffeine-link"
              aria-label="Caffeine AI"
            >
              caffeine.ai
            </a>
          </div>

          {/* Desktop nav */}
          {!isMobile && (
            <nav
              className="flex items-center gap-1 ml-3"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map(({ to, label, icon: Icon, ocid }) => {
                const active = currentPath.startsWith(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-smooth ${
                      active
                        ? "bg-primary/15 text-primary neon-border-cyan"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    }`}
                    data-ocid={ocid}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="ml-auto flex items-center gap-2">
            {/* Streak indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/15 border border-accent/30 text-xs font-mono">
              <span className="streak-pulse text-accent font-bold">⚡</span>
              <span className="text-muted-foreground">STREAK</span>
            </div>

            {/* Upgrade button */}
            <button
              type="button"
              onClick={() => setUpgradeOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold font-mono border border-accent/50 bg-accent/10 text-accent hover:bg-accent/20 transition-smooth neon-border-magenta"
              data-ocid="upgrade-btn"
              aria-label="Upgrade to Premium"
            >
              <Crown className="w-3.5 h-3.5" />
              Upgrade
            </button>

            {/* Gaming console profile avatar */}
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: "oklch(0.14 0.02 220)",
                border: "1.5px solid #00f5ff",
                boxShadow: "0 0 8px 2px #00f5ff88, 0 0 2px 1px #00f5ff55 inset",
              }}
              aria-label="Gaming console avatar"
              data-ocid="profile-avatar"
            >
              {/* Inline SVG: classic game controller */}
              <svg
                width="22"
                height="16"
                viewBox="0 0 22 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Controller body */}
                <path
                  d="M4.5 3.5 C2 3.5 1 6 1 8 C1 11.5 3 14.5 5.5 14.5 C7 14.5 7.5 13.5 9 12 L11 12 L13 12 C14.5 13.5 15 14.5 16.5 14.5 C19 14.5 21 11.5 21 8 C21 6 20 3.5 17.5 3.5 Z"
                  fill="#00f5ff22"
                  stroke="#00f5ff"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />
                {/* D-pad horizontal */}
                <rect
                  x="4"
                  y="7.25"
                  width="5"
                  height="1.5"
                  rx="0.4"
                  fill="#00f5ff"
                  opacity="0.85"
                />
                {/* D-pad vertical */}
                <rect
                  x="5.875"
                  y="5.5"
                  width="1.5"
                  height="5"
                  rx="0.4"
                  fill="#00f5ff"
                  opacity="0.85"
                />
                {/* Face buttons */}
                <circle
                  cx="16"
                  cy="6.5"
                  r="0.85"
                  fill="#ff00ff"
                  opacity="0.9"
                />
                <circle
                  cx="17.8"
                  cy="8"
                  r="0.85"
                  fill="#00f5ff"
                  opacity="0.9"
                />
                <circle
                  cx="16"
                  cy="9.5"
                  r="0.85"
                  fill="#39ff14"
                  opacity="0.9"
                />
                <circle
                  cx="14.2"
                  cy="8"
                  r="0.85"
                  fill="#ffcc00"
                  opacity="0.9"
                />
                {/* Left joystick */}
                <circle
                  cx="8.5"
                  cy="5"
                  r="1.2"
                  fill="none"
                  stroke="#00f5ff"
                  strokeWidth="0.7"
                  opacity="0.7"
                />
                <circle cx="8.5" cy="5" r="0.5" fill="#00f5ff" opacity="0.5" />
                {/* Right joystick */}
                <circle
                  cx="13.5"
                  cy="10"
                  r="1.2"
                  fill="none"
                  stroke="#00f5ff"
                  strokeWidth="0.7"
                  opacity="0.7"
                />
                <circle
                  cx="13.5"
                  cy="10"
                  r="0.5"
                  fill="#00f5ff"
                  opacity="0.5"
                />
                {/* Start/Select buttons */}
                <rect
                  x="10"
                  y="7.5"
                  width="1"
                  height="0.7"
                  rx="0.3"
                  fill="#00f5ff"
                  opacity="0.6"
                />
                <rect
                  x="11.25"
                  y="7.5"
                  width="1"
                  height="0.7"
                  rx="0.3"
                  fill="#00f5ff"
                  opacity="0.6"
                />
              </svg>
            </div>

            {/* Mobile menu toggle */}
            {isMobile && (
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="w-8 h-8 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                data-ocid="mobile-menu-btn"
              >
                {menuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Mobile dropdown nav */}
        {isMobile && menuOpen && (
          <nav
            className="border-t border-border bg-card px-4 py-2 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map(({ to, label, icon: Icon, ocid }) => {
              const active = currentPath.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-md text-sm transition-smooth ${
                    active
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                  data-ocid={ocid}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              );
            })}
            {/* Mobile upgrade button */}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setUpgradeOpen(true);
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-bold text-accent border border-accent/40 bg-accent/10 mt-1 transition-smooth"
              data-ocid="mobile-upgrade-btn"
            >
              <Crown className="w-4 h-4" />
              Upgrade to Premium — ₹50
            </button>
          </nav>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 pt-14" data-ocid="main-content">
        {children}
      </main>

      {/* Footer */}
      <footer
        className="bg-card border-t border-border px-4 py-4"
        data-ocid="footer"
      >
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} GamingGuide.ai · Made by{" "}
          <span className="text-glow-magenta font-semibold">
            Bombastic Team
          </span>
          {" · "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors underline-accent"
          >
            Built with caffeine.ai
          </a>
        </p>
      </footer>

      <Toaster theme="dark" richColors position="bottom-right" />
      <UpgradeModal open={upgradeOpen} onOpenChange={setUpgradeOpen} />
    </div>
  );
}
