"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { ArrowRight, Phone, Mail } from "lucide-react";
import Loader from "../../assets/loading.json";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function ContactPage() {
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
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

    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
        <LottiePlayer autoplay loop src={Loader} style={{ height: 400, width: 400 }} />
      </div>
    );
  }

  return (
    <main className="transition-all duration-300 bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
      <Header isDark={isDark} onToggleDark={toggleDark} />

      {/* Hero */}
      <section className="relative h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] opacity-90" />
        <div className="relative text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-lg md:text-xl text-white/90">
            We'd love to hear from you! Reach out with questions, feedback, or inquiries.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Send a Message</h2>
        <form className="grid gap-6 max-w-3xl mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded-xl border border-[var(--color-border)] dark:border-[var(--color-border)] bg-[var(--color-card)] dark:bg-[var(--color-card)] text-[var(--color-text-primary)]"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-4 rounded-xl border border-[var(--color-border)] dark:border-[var(--color-border)] bg-[var(--color-card)] dark:bg-[var(--color-card)] text-[var(--color-text-primary)]"
          />
          <textarea
            placeholder="Your Message"
            rows={6}
            className="p-4 rounded-xl border border-[var(--color-border)] dark:border-[var(--color-border)] bg-[var(--color-card)] dark:bg-[var(--color-card)] text-[var(--color-text-primary)]"
          />
          <button
            type="submit"
            className="px-8 py-4 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white font-semibold rounded-full hover:scale-105 transition"
          >
            Send Message <ArrowRight className="inline ml-2 h-5 w-5" />
          </button>
        </form>
      </section>

      {/* Contact Details */}
      <section className="py-24 bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
        <h2 className="text-4xl font-bold text-center mb-12">Our Contact Details</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 text-center">
          <div className="flex flex-col items-center space-y-3">
            <Mail className="h-8 w-8 text-[var(--color-primary)] dark:text-[var(--color-secondary)]" />
            <p className="text-lg font-semibold">info@ourschool.com</p>
          </div>
          <div className="flex flex-col items-center space-y-3">
            <Phone className="h-8 w-8 text-[var(--color-primary)] dark:text-[var(--color-secondary)]" />
            <p className="text-lg font-semibold">+123 456 7890</p>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Find Us</h2>
        <div className="w-full h-96 rounded-3xl overflow-hidden shadow-md">
          <iframe
            src="https://maps.google.com/maps?q=123%20School%20Road&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* CTA / Reach Out */}
      <section className="py-28 max-w-7xl mx-auto px-6 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white text-center">
        <h2 className="text-4xl font-bold mb-6">Have More Questions?</h2>
        <p className="mb-6 text-lg">
          Our team is here to help. Contact us via email or phone for any additional inquiries.
        </p>
        <button className="px-8 py-4 bg-white text-[var(--color-primary)] dark:text-[var(--color-secondary)] font-semibold rounded-full hover:scale-105 transition">
          Contact Us <ArrowRight className="inline ml-2 h-5 w-5" />
        </button>
      </section>

      <Footer />
    </main>
  );
}
