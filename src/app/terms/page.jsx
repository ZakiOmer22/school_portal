"use client";

import { useEffect, useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { ChevronRight } from "lucide-react";

export default function TermsPage() {
  const [isDark, setIsDark] = useState(false);

  // Initialize theme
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
            Home <ChevronRight className="inline h-4 w-4 mx-1" /> Terms & Conditions
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Terms & Conditions</h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Last updated: September 1, 2025
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="max-w-5xl mx-auto px-6 py-16 space-y-10">
        <p>
          Welcome to School Portal! By accessing or using our website, you agree to comply with
          these Terms & Conditions. Please read carefully.
        </p>

        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-2">1. Acceptance of Terms</h2>
            <p>
              By using our services, you acknowledge that you have read, understood, and agree to
              be bound by these Terms & Conditions.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">2. Use of the Website</h2>
            <p>
              You may use the website only for lawful purposes. You agree not to engage in any
              activity that may harm, disrupt, or interfere with the functioning of the website or
              its services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">3. Intellectual Property</h2>
            <p>
              All content, images, logos, and text on this website are the property of School
              Portal and are protected by copyright laws. You may not reproduce, distribute, or
              use any content without prior written permission.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">4. User Accounts</h2>
            <p>
              Certain sections may require you to create an account. You are responsible for
              maintaining the confidentiality of your account information and for all activities
              under your account.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">5. Privacy Policy</h2>
            <p>
              Our Privacy Policy explains how we collect and use your personal information. By
              using this website, you consent to our privacy practices.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">6. Limitation of Liability</h2>
            <p>
              School Portal is not liable for any damages arising from the use of the website,
              including indirect, incidental, or consequential damages.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">7. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for
              the content, accuracy, or practices of these external sites.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">8. Modifications to Terms</h2>
            <p>
              We reserve the right to update or modify these Terms & Conditions at any time.
              Changes will be posted here, and your continued use of the website constitutes
              acceptance of the updated terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">9. Governing Law</h2>
            <p>
              These terms are governed by and construed in accordance with the laws of the country
              in which School Portal operates.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">10. Contact Information</h2>
            <p>
              If you have questions regarding these Terms & Conditions, contact us at{" "}
              <a
                href="mailto:support@schoolportal.com"
                className="text-[var(--color-primary)] dark:text-[var(--color-secondary)] underline"
              >
                support@schoolportal.com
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
