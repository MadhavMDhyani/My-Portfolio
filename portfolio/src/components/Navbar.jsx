import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight, FiDownload } from "react-icons/fi";
import { hasResume, personalInfo } from "../utils/data";

const navItems = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-bg/95 backdrop-blur-sm border-b border-border pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex w-full max-w-page items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        <a
          href="#top"
          className="text-base font-semibold tracking-tight text-ink hover:text-accent transition-colors min-h-[44px] inline-flex items-center rounded-card px-1 -ml-1"
        >
          {personalInfo.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted hover:text-ink transition-colors min-h-[44px] inline-flex items-center rounded-card px-1"
            >
              {item.label}
            </a>
          ))}

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted hover:text-ink transition-colors min-h-[44px] inline-flex items-center gap-1 rounded-card px-1"
          >
            <span>GitHub</span>
            <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {hasResume && (
            <a
              href={personalInfo.resume}
              download
              className="inline-flex min-h-[40px] items-center gap-2 rounded-card border border-accent bg-surface px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-surface"
            >
              <FiDownload className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-card border border-border bg-surface text-ink hover:border-accent hover:text-accent transition-colors"
        >
          {mobileMenuOpen ? (
            <FiX className="h-5 w-5" aria-hidden="true" />
          ) : (
            <FiMenu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-surface md:hidden"
          >
            <div className="mx-auto flex max-w-page flex-col gap-1 px-4 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-card px-3 text-base font-medium text-ink hover:bg-bg hover:text-accent transition-colors"
                >
                  {item.label}
                </a>
              ))}

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center gap-1.5 rounded-card px-3 text-base font-medium text-ink hover:bg-bg hover:text-accent transition-colors"
              >
                <span>GitHub</span>
                <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {hasResume && (
                <a
                  href={personalInfo.resume}
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-card bg-accent px-4 py-2 text-sm font-medium text-surface hover:opacity-90 transition-opacity"
                >
                  <FiDownload className="h-4 w-4" aria-hidden="true" />
                  <span>Resume</span>
                </a>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
