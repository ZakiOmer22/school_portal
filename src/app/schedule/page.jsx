"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight, Calendar, Clock, FileText, Phone, HelpCircle } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Loader from "../../assets/loading.json";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function SchedulePage() {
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

    const timer = setTimeout(() => setLoading(false), 1500);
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
        <LottiePlayer autoplay loop src={Loader} style={{ height: 300, width: 300 }} />
      </div>
    );
  }

  const weeklySchedule = [
    { day: "Monday", classes: ["Math", "English", "Science", "PE"] },
    { day: "Tuesday", classes: ["History", "Art", "Math", "Music"] },
    { day: "Wednesday", classes: ["English", "Science", "Geography", "PE"] },
    { day: "Thursday", classes: ["Math", "Computer", "Art", "Music"] },
    { day: "Friday", classes: ["English", "Science", "History", "Sports"] },
  ];

  const specialEvents = [
    { date: "Sept 20", event: "School Open House" },
    { date: "Oct 10", event: "Parent-Teacher Meeting" },
  ];

  const extracurriculars = [
    { activity: "Football Club", time: "Mon & Wed 3:30-5:00 PM" },
    { activity: "Art Club", time: "Tue & Thu 3:30-5:00 PM" },
    { activity: "Music Band", time: "Fri 2:30-4:00 PM" },
  ];

  const faqs = [
    { q: "Can I change my child’s schedule?", a: "Yes, contact the administration office to request schedule changes." },
    { q: "Are extracurriculars mandatory?", a: "Students are encouraged to participate but not all are mandatory." },
  ];

  return (
    <main className="transition-colors duration-300 bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
      <Header isDark={isDark} onToggleDark={toggleDark} />

      {/* Hero */}
      <section className="relative h-[500px] flex items-center justify-center">
        <Image src="https://picsum.photos/id/1032/1600/500" alt="Schedule Hero" fill className="object-cover" />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 bg-black/30">
          <h1 className="text-5xl md:text-6xl font-bold drop-shadow-lg mb-4 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
            School Schedule
          </h1>
          <p className="max-w-3xl text-lg md:text-xl text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">
            Stay updated with our weekly classes, events, and activities.
          </p>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
          Weekly Schedule
        </h2>
        <div className="grid md:grid-cols-5 gap-6">
          {weeklySchedule.map((day, i) => (
            <div key={i} className="bg-[var(--color-card)] dark:bg-[var(--color-card)] p-6 rounded-3xl shadow-md text-center">
              <h3 className="text-xl font-semibold mb-4">{day.day}</h3>
              <ul className="space-y-2">
                {day.classes.map((cls, idx) => (
                  <li key={idx} className="flex items-center justify-center space-x-2 text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">
                    <Clock className="h-5 w-5 text-[var(--color-primary)] dark:text-[var(--color-secondary)]" />
                    <span>{cls}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Special Events */}
      <section className="py-28 max-w-7xl mx-auto px-6 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white text-center">
        <h2 className="text-4xl font-extrabold mb-12">Special Events & Holidays</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {specialEvents.map((ev, i) => (
            <div key={i} className="bg-white dark:bg-[var(--color-card)] text-[var(--color-text-primary)] rounded-3xl p-6 shadow-md">
              <h3 className="text-xl font-semibold">{ev.event}</h3>
              <p className="mt-2">{ev.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Extracurriculars */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
          Extracurricular Activities
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {extracurriculars.map((act, i) => (
            <div key={i} className="bg-[var(--color-card)] dark:bg-[var(--color-card)] p-6 rounded-3xl shadow-md text-center">
              <h3 className="text-xl font-semibold mb-2">{act.activity}</h3>
              <p className="text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">{act.time}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Download Schedule */}
      <section className="py-28 max-w-7xl mx-auto px-6 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white text-center">
        <h2 className="text-4xl font-extrabold mb-6">Download Full Schedule</h2>
        <p className="mb-6 text-lg">Get the complete schedule in PDF format for offline use.</p>
        <button className="px-8 py-4 bg-white text-[var(--color-primary)] dark:text-[var(--color-secondary)] font-semibold rounded-full hover:bg-gray-100 transition">
          Download PDF <FileText className="inline ml-2 h-5 w-5" />
        </button>
      </section>

      {/* FAQ */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">Schedule FAQs</h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[var(--color-card)] dark:bg-[var(--color-card)] shadow-md hover:shadow-lg transition">
              <h3 className="flex items-center text-xl font-semibold mb-2">
                <HelpCircle className="h-6 w-6 text-[var(--color-primary)] dark:text-[var(--color-secondary)] mr-2" /> {faq.q}
              </h3>
              <p className="text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="py-28 max-w-7xl mx-auto px-6 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white text-center">
        <h2 className="text-4xl font-extrabold mb-6">Contact Scheduling Office</h2>
        <p className="mb-6 text-lg">Need help? Reach out to our scheduling office for any queries.</p>
        <div className="flex justify-center items-center space-x-3">
          <Phone className="h-6 w-6" />
          <span>(123) 456-7890</span>
        </div>
      </section>

      <Footer />
    </main>
  );
}
