"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight, BookOpen, Award, Users } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Loader from "../../assets/loading.json";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function AcademicsPage() {
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(true);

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

  const levels = [
    { name: "Kindergarten", subjects: ["Storytelling", "Basic Math", "Arts & Crafts", "Music & Movement"], image: "https://picsum.photos/id/1011/800/500" },
    { name: "Primary", subjects: ["Mathematics", "English", "Science", "Social Studies", "Physical Education"], image: "https://picsum.photos/id/1015/800/500" },
    { name: "Secondary", subjects: ["Mathematics", "English", "Biology", "Chemistry", "History", "ICT", "Art"], image: "https://picsum.photos/id/1016/800/500" },
  ];

  const activities = [
    { title: "Sports Club", desc: "Soccer, basketball, athletics, and more.", icon: <Users className="h-6 w-6 text-white" /> },
    { title: "Art & Music", desc: "Painting, choir, and instrument lessons.", icon: <BookOpen className="h-6 w-6 text-white" /> },
    { title: "Science Club", desc: "Hands-on experiments and STEM projects.", icon: <Award className="h-6 w-6 text-white" /> },
  ];

  const teachers = [
    { name: "Mrs. Angela Smith", role: "Head Teacher - Kindergarten", image: "https://picsum.photos/id/1005/200/200" },
    { name: "Mr. David Lee", role: "Primary School Teacher", image: "https://picsum.photos/id/1006/200/200" },
    { name: "Ms. Laura Chen", role: "Secondary School Teacher", image: "https://picsum.photos/id/1008/200/200" },
  ];

  const achievements = [
    { title: "Best School Award 2024", desc: "Recognized for excellence in primary and secondary education.", icon: <Award className="h-6 w-6 text-white" /> },
    { title: "100% Student Graduation", desc: "All students successfully completed the academic year.", icon: <BookOpen className="h-6 w-6 text-white" /> },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
        <LottiePlayer autoplay loop src={Loader} style={{ height: 300, width: 300 }} />
      </div>
    );
  }

  return (
    <main className="transition-colors duration-300 bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
      <Header isDark={isDark} onToggleDark={toggleDark} />

      {/* Hero */}
      <section className="relative h-[500px] flex items-center justify-center">
        <Image src="https://picsum.photos/id/1005/1600/500" alt="Academics Hero" fill className="object-cover" />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 bg-black/30">
          <h1 className="text-5xl md:text-6xl font-bold drop-shadow-lg mb-4 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">Our Academic Programs</h1>
          <p className="max-w-3xl text-lg md:text-xl text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">Holistic education for Kindergarten, Primary, and Secondary levels.</p>
        </div>
      </section>

      {/* Levels */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center text-[var(--color-primary)] dark:text-[var(--color-secondary)] mb-12">Grade Levels & Subjects</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {levels.map((lvl, i) => (
            <div key={i} className="relative bg-[var(--color-card)] dark:bg-[var(--color-card)] rounded-3xl shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition duration-300 overflow-hidden">
              <div className="relative h-56">
                <Image src={lvl.image} alt={lvl.name} fill className="object-cover rounded-t-3xl" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[var(--color-primary)] dark:text-[var(--color-secondary)] mb-4">{lvl.name}</h3>
                <ul className="space-y-2 text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)] list-disc list-inside">
                  {lvl.subjects.map((sub, idx) => <li key={idx} className="hover:text-[var(--color-secondary)] transition">{sub}</li>)}
                </ul>
              </div>
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] rounded-full opacity-30 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Extracurricular */}
      <section className="py-24 max-w-7xl mx-auto px-6 space-y-12 bg-[var(--color-bg)] dark:bg-[var(--color-bg)] transition-colors duration-300">
        <h2 className="text-4xl font-bold text-center text-[var(--color-primary)] dark:text-[var(--color-secondary)]">Extracurricular Activities</h2>
        <div className="grid md:grid-cols-3 gap-12 mt-12">
          {activities.map((act, i) => (
            <div key={i} className="rounded-3xl p-6 shadow-md hover:scale-105 transition-transform duration-300 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)]">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[var(--color-secondary)] dark:bg-[var(--color-primary)] mx-auto mb-4">{act.icon}</div>
              <h3 className="text-xl font-semibold text-white">{act.title}</h3>
              <p className="text-white mt-2">{act.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Teachers */}
      <section className="py-24 max-w-7xl mx-auto px-6 space-y-12">
        <h2 className="text-4xl font-bold text-center text-[var(--color-primary)] dark:text-[var(--color-secondary)]">Teacher Spotlight</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {teachers.map((t, i) => (
            <div key={i} className="rounded-3xl shadow-md p-6 text-center hover:scale-105 transition-transform duration-300 bg-[var(--color-card)] dark:bg-[var(--color-card)]">
              <Image src={t.image} alt={t.name} width={128} height={128} className="mx-auto rounded-full object-cover mb-4" />
              <h3 className="text-xl font-semibold text-[var(--color-primary)] dark:text-[var(--color-secondary)]">{t.name}</h3>
              <p className="text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 max-w-7xl mx-auto px-6 space-y-12 bg-[var(--color-bg)] dark:bg-[var(--color-bg)] transition-colors duration-300">
        <h2 className="text-4xl font-bold text-center text-[var(--color-primary)] dark:text-[var(--color-secondary)]">School Achievements</h2>
        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {achievements.map((ach, i) => (
            <div key={i} className="rounded-3xl p-6 shadow-md hover:scale-105 transition-transform duration-300 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)]">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-[var(--color-secondary)] dark:bg-[var(--color-primary)] mx-auto mb-4">{ach.icon}</div>
              <h3 className="text-xl font-semibold text-white">{ach.title}</h3>
              <p className="text-white mt-2">{ach.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Our School</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">Enroll now to give your child a strong foundation in academics and extracurriculars.</p>
        <button className="px-8 py-4 bg-white text-[var(--color-primary)] font-semibold rounded-full hover:bg-gray-100 transition">
          Apply Now <ArrowRight className="inline ml-2 h-5 w-5" />
        </button>
      </section>

      <Footer />
    </main>
  );
}
