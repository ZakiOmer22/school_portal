"use client";

import { School, Sun, Moon, Menu, X, User } from "lucide-react";
import { useState } from "react";

export default function Header({ isDark, onToggleDark, user }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const links = [
    { name: "About", href: "/about" },
    { name: "Academics", href: "/academics" },
    { name: "Admissions", href: "/admissions" },
    { name: "Schedule", href: "/schedule" },
    { name: "News", href: "/news" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-black/20 border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <a href="/" className="flex items-center gap-2">
            <img src="/icon.png" alt="Logo" className="h-10 w-10" />
            <span className="font-semibold text-lg text-[var(--color-text-primary)]">
              School Portal
            </span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleDark}
            className="rounded-xl border border-[var(--color-border)] p-2"
            aria-label="Toggle Dark Mode"
          >
            {isDark ? (
              <Sun className="h-5 w-5 text-[var(--color-text-secondary)]" />
            ) : (
              <Moon className="h-5 w-5 text-[var(--color-text-secondary)]" />
            )}
          </button>

          {!user ? (
            <a
              href="/auth/login"
              className="rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm font-semibold hover:bg-[var(--color-primary)] hover:text-white transition-colors text-[var(--color-text-primary)]"
            >
              Login
            </a>
          ) : null}

          {/* Mobile Hamburger */}
          <button
            onClick={toggleMenu}
            className="md:hidden rounded-md p-2"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-[var(--color-text-secondary)]" />
            ) : (
              <Menu className="h-6 w-6 text-[var(--color-text-secondary)]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-card)] dark:bg-[var(--color-card)]">
          <nav className="flex flex-col px-4 py-3 space-y-2">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="py-2 px-3 rounded-md text-[var(--color-text-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}

            {/* Logged-in user inside mobile menu */}
            {user && (
              <div className="mt-4 pt-4 border-t border-[var(--color-border)] flex items-center gap-3">
                <User className="h-6 w-6 text-[var(--color-primary)]" />
                <span className="text-[var(--color-text-primary)] font-medium">
                  {user.name}
                </span>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
