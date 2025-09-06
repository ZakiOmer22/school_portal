"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  CheckCircle,
  ArrowRight,
  HelpCircle,
  Calendar,
  Phone,
} from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Loader from "../../assets/loading.json";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function AdmissionsPage() {
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(true);

  // Dark mode setup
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

    const timer = setTimeout(() => setLoading(false), 1200);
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
      <div
        className="flex items-center justify-center min-h-screen"
        style={{ background: "var(--color-bg)" }}
      >
        <LottiePlayer
          autoplay
          loop
          src={Loader}
          style={{ height: 250, width: 250 }}
        />
      </div>
    );
  }

  return (
    <main style={{ background: "var(--color-bg)", color: "var(--color-text-primary)" }}>
      <Header isDark={isDark} onToggleDark={toggleDark} />

      {/* Hero */}
      <section className="relative h-[500px] flex items-center justify-center">
        <Image
          src="https://picsum.photos/id/1025/1600/500"
          alt="Admissions Hero"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4"
             style={{ background: "rgba(0,0,0,0.55)", color: "#fff" }}>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Admissions at Our School
          </h1>
          <p className="max-w-3xl text-lg md:text-xl">
            Join our diverse and vibrant learning community today.
          </p>
        </div>
      </section>

      {/* Welcome */}
      <section className="py-20 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Welcome to Admissions</h2>
        <p className="text-lg max-w-3xl mx-auto"
           style={{ color: "var(--color-text-secondary)" }}>
          We provide equal opportunities for every child to thrive in academics,
          sports, arts, and personal growth. Explore our admission process,
          requirements, and how you can be part of our school.
        </p>
      </section>

      {/* Requirements */}
      <section className="py-20"
               style={{ background: "var(--color-card)", borderTop: `1px solid var(--color-border)` }}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Admission Requirements
          </h2>
          <ul className="grid md:grid-cols-2 gap-6 text-lg">
            {[
              "Completed application form",
              "Copy of birth certificate",
              "Recent passport photographs",
              "Previous school report cards",
              "Medical record (immunization, allergies)",
              "Interview with parents & student",
            ].map((req, i) => (
              <li key={i} className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6" style={{ color: "var(--color-primary)" }} />
                <span style={{ color: "var(--color-text-secondary)" }}>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Admission Process</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: "01", title: "Apply Online", desc: "Fill out the application form." },
            { step: "02", title: "Submit Documents", desc: "Provide certificates and records." },
            { step: "03", title: "Interview & Enrollment", desc: "Meet our team and finalize admission." },
          ].map((s, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl shadow-md text-center transition-transform hover:scale-105"
              style={{ background: "var(--color-card)", border: `1px solid var(--color-border)` }}
            >
              <span className="text-5xl font-extrabold" style={{ color: "var(--color-primary)" }}>
                {s.step}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2" style={{ color: "var(--color-text-secondary)" }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 text-center"
               style={{ background: "var(--color-primary)", color: "#fff" }}>
        <h2 className="text-4xl font-bold mb-6">Contact Admissions</h2>
        <p className="mb-6 max-w-2xl mx-auto">
          Have questions? Reach out to our admissions office for assistance.
        </p>
        <div className="flex justify-center items-center space-x-3">
          <Phone className="h-6 w-6" />
          <span>(123) 456-7890</span>
        </div>
      </section>

      <Footer />
    </main>
  );
}
