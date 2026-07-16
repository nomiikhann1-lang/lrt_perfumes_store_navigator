import { Link } from "@tanstack/react-router";
import { Moon, Sun, ChevronLeft } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import logo from "@/assets/logo.png";

export function Shell({
  children,
  back,
  title,
}: {
  children: ReactNode;
  back?: string;
  title?: string;
}) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(prefersDark);
    document.documentElement.classList.toggle("dark", prefersDark);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-2xl items-center gap-3 px-4">
          {back ? (
            <Link
              to={back}
              className="-ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
              aria-label="Back"
            >
              <ChevronLeft className="h-5 w-5" />
            </Link>
          ) : (
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="LRT Perfumes" className="h-8 w-8 rounded-lg object-contain" />
              <span className="font-display text-lg tracking-wide">LRT</span>
            </Link>
          )}
          <div className="min-w-0 flex-1 truncate text-center font-display text-base">
            {title}
          </div>
          <button
            onClick={toggle}
            className="-mr-2 inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 pb-24 pt-6">{children}</main>
      <footer className="border-t border-border/60 py-6 text-center">
        <div className="mx-auto flex max-w-2xl items-center justify-center gap-2 text-xs text-muted-foreground">
          <img src={logo} alt="" className="h-4 w-4 object-contain opacity-80" />
          <span>© {new Date().getFullYear()} LRT Perfumes</span>
        </div>
      </footer>
    </div>
  );
}
