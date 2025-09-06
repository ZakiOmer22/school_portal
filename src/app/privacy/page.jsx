"use client";

import { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { ChevronRight } from "lucide-react";

export default function PrivacyPolicyPage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const stored = localStorage.getItem("theme:dark");
    if (stored === "true") {
      root.classList.add("dark");
      setIsDark(true);
    } else if (stored === "false") {
      root.classList.remove("dark");
      setIsDark(false);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      root.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleDark = () => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove("dark");
      localStorage.setItem("theme:dark", "false");
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme:dark", "true");
    }
    setIsDark(!isDark);
  };

  return (
    <main className="transition-colors duration-300 bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
      <Header isDark={isDark} onToggleDark={toggleDark} />

      {/* Breadcrumb + Title */}
      <section className="py-12 bg-[var(--color-bg)] dark:bg-[var(--color-bg)] border-b border-[var(--color-border)]">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-sm text-[var(--color-text-secondary)] mb-2">
            Home <ChevronRight className="inline h-4 w-4 mx-1" /> Privacy Policy
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Last updated: September 1, 2025
          </p>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="max-w-5xl mx-auto px-6 py-16 space-y-10">
        <p>
          Your privacy is important to us. This Privacy Policy explains how School Portal collects,
          uses, and protects your personal information when you use our website and services.
        </p>

        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-2">1. Information We Collect</h2>
            <p>
              We collect information you provide directly, such as account registration, contact
              forms, and surveys. We also collect information automatically, including usage data
              and cookies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">2. Use of Information</h2>
            <p>
              The information we collect is used to provide, maintain, and improve our services,
              communicate with you, and personalize your experience.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">3. Sharing of Information</h2>
            <p>
              We do not sell your personal information. We may share information with service
              providers, legal authorities if required, or in connection with business
              transactions.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">4. Cookies & Tracking</h2>
            <p>
              We use cookies and similar technologies to track activity, improve user experience,
              and analyze site usage. You can manage cookie preferences through your browser.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">5. Data Security</h2>
            <p>
              We implement reasonable security measures to protect your personal information.
              However, no method of transmission over the Internet is completely secure.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">6. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party sites. We are not responsible for the
              privacy practices or content of those sites.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">7. Children's Privacy</h2>
            <p>
              Our services are not directed to children under 13, and we do not knowingly collect
              information from children.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Updates will be posted here,
              and your continued use constitutes acceptance of the revised policy.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">9. Contact Us</h2>
            <p>
              For questions about this Privacy Policy, contact us at{" "}
              <a
                href="mailto:privacy@schoolportal.com"
                className="text-[var(--color-primary)] dark:text-[var(--color-secondary)] underline"
              >
                privacy@schoolportal.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
