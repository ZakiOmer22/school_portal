"use client";

import Link from "next/link";
import { Facebook, Twitter, Linkedin } from "lucide-react";
import PoweredBy from "./PoweredBy";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)] dark:bg-[var(--color-card)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo + Address */}
          <div>
            <div className="flex items-center gap-2">
              <img src="/icon.png" alt="Logo" className="h-12 w-12" />
              <span className="font-semibold">School Portal</span>
            </div>
            <p className="mt-3 text-sm text-[var(--color-text-secondary)] max-w-xs">
              Madison Avenue 10-12, New York, United States
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 grid place-items-center rounded-full border border-[var(--color-border)] hover:bg-[var(--color-primary)] hover:text-white transition"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 grid place-items-center rounded-full border border-[var(--color-border)] hover:bg-[var(--color-primary)] hover:text-white transition"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 w-8 grid place-items-center rounded-full border border-[var(--color-border)] hover:bg-[var(--color-primary)] hover:text-white transition"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Footer columns */}
          <FooterCol
            title="Pages"
            links={[
              { label: "Home", href: "/" },
              { label: "Program", href: "/program" },
              { label: "About Us", href: "/about" },
              { label: "Admission", href: "/admissions" },
            ]}
          />
          <FooterCol
            title="Profile"
            links={[
              { label: "Achievement", href: "/achievement" },
              { label: "Gallery", href: "/gallery" },
              { label: "Contact Us", href: "/contact" },
              { label: "Blog", href: "/news" },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { label: "Career", href: "/career" },
              { label: "Scholarship", href: "/scholarship" },
              { label: "Alumni", href: "/alumni" },
              { label: "Events", href: "/events" },
            ]}
          />
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-text-secondary)]">
          <p>© {new Date().getFullYear()} School Portal. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-[var(--color-primary)]">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="hover:text-[var(--color-primary)]">
              Privacy Policy
            </Link>
          </div>
        </div>

        <PoweredBy />
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h6 className="font-semibold mb-3">{title}</h6>
      <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="hover:text-[var(--color-primary)]">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
