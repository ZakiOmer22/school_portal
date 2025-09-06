"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight, ShieldCheck, GraduationCap, Star } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Loader from "../../assets/loading.json";

// Dynamic import for Lottie
const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function AboutPage() {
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

  // Team members
  const teamMembers = [
    {
      name: "Alice Johnson",
      role: "Principal",
      image:
        "https://images.unsplash.com/photo-1603415526960-f7e0328f06b0?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Mark Thompson",
      role: "Head of IT",
      image:
        "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Sophia Lee",
      role: "Senior Teacher",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "James Carter",
      role: "IT Instructor",
      image:
        "https://images.unsplash.com/photo-1614287683352-7b03b1fd9dc0?auto=format&fit=crop&w=400&q=80",
    },
  ];

  // Achievements
  const achievements = [
    {
      title: "Tech Innovation Award",
      desc: "Awarded for excellence in IT education.",
      icon: <ShieldCheck className="h-6 w-6 text-gray-50" />,
    },
    {
      title: "100% Student Placement",
      desc: "All graduates secured jobs or internships.",
      icon: <GraduationCap className="h-6 w-6 text-gray-50" />,
    },
    {
      title: "Global Recognition",
      desc: "Accredited and recognized internationally.",
      icon: <Star className="h-6 w-6 text-gray-50" />,
    },
  ];

  // Core values
  const values = [
    { title: "Innovation", desc: "Encouraging creative solutions and problem-solving." },
    { title: "Excellence", desc: "Striving for the highest standards in education." },
    { title: "Integrity", desc: "Building trust and transparency in all we do." },
  ];

  // History
  const history = {
    title: "Our History",
    desc: "Founded with a vision to innovate IT education, our school has grown into a leading technology institution recognized nationally and internationally.",
    image:
      "https://images.unsplash.com/photo-1581091870620-4b0a92a066f4?auto=format&fit=crop&w=800&q=80",
  };

  // Programs
  const programs = {
    title: "Our Programs",
    desc: "We offer a range of programs including coding, networking, cybersecurity, and AI, designed to equip students with skills for the modern world.",
    image:
      "https://images.unsplash.com/photo-1603415526960-f7e0328f06b0?auto=format&fit=crop&w=800&q=80",
  };

  // Alumni
  const alumni = [
    {
      name: "Lara Smith",
      achievement: "Lead Developer at TechCorp",
      image:
        "https://images.unsplash.com/photo-1614287683352-7b03b1fd9dc0?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Michael Lee",
      achievement: "Cybersecurity Analyst at SecureNet",
      image:
        "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80",
    },
  ];

  // Community Engagement
  const community = [
    {
      title: "Tech Workshops",
      desc: "Hands-on workshops for local students and enthusiasts.",
      image:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Volunteering",
      desc: "Students participate in community outreach programs and charity events.",
      image:
        "https://images.unsplash.com/photo-1581091870620-4b0a92a066f4?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Jane Doe",
      role: "Alumni",
      feedback: "This school shaped my career in IT and gave me amazing opportunities.",
    },
    {
      name: "John Smith",
      role: "Parent",
      feedback: "A supportive environment where students thrive academically and personally.",
    },
  ];

  if (loading) {
    return (
      <div
        style={{ backgroundColor: "var(--color-bg)" }}
        className="flex items-center justify-center min-h-screen"
      >
        <LottiePlayer autoplay loop src={Loader} style={{ height: 400, width: 400 }} />
      </div>
    );
  }

  return (
    <main
      style={{
        backgroundColor: "var(--color-bg)",
        color: "var(--color-text-primary)",
        transition: "all 0.3s ease",
      }}
    >
      <Header isDark={isDark} onToggleDark={toggleDark} />

      {/* Hero */}
      <section className="relative h-[600px] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80"
          alt="Hero"
          fill
          className="object-cover"
        />
        <div
          className="absolute inset-0 flex flex-col justify-center items-center text-center px-4"
          style={{ background: "rgba(0,0,0,0.35)" }}
        >
          <h1
            style={{ color: "var(--color-primary)" }}
            className="text-5xl md:text-6xl font-bold drop-shadow-lg mb-4"
          >
            About Our School Portal
          </h1>
          <p
            style={{ color: "var(--color-text-secondary)" }}
            className="max-w-3xl text-lg md:text-xl"
          >
            Empowering students through technology-focused education with innovation and creativity.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 max-w-7xl mx-auto px-6 space-y-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 style={{ color: "var(--color-text-primary)" }} className="text-4xl font-bold">
              Our Mission
            </h2>
            <p style={{ color: "var(--color-text-secondary)" }} className="text-lg">
              Provide high-quality IT-focused education, empowering students with knowledge, critical thinking, and practical skills for the future.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-md">
            <Image
              src={history.image}
              alt="Mission"
              width={800}
              height={500}
              className="object-cover hover:scale-105 transition-transform w-full h-full"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="overflow-hidden rounded-3xl shadow-md">
            <Image
              src={programs.image}
              alt="Vision"
              width={800}
              height={500}
              className="object-cover hover:scale-105 transition-transform w-full h-full"
            />
          </div>
          <div className="space-y-6">
            <h2 style={{ color: "var(--color-text-primary)" }} className="text-4xl font-bold">
              Our Vision
            </h2>
            <p style={{ color: "var(--color-text-secondary)" }} className="text-lg">
              To be recognized as a leading technology school fostering innovation, creativity, and a lifelong love for learning.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-12">
          <h2 style={{ color: "var(--color-text-primary)" }} className="text-4xl font-bold">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((val, i) => (
              <div key={i} className="rounded-2xl p-6 shadow-md">
                <h3 style={{ color: "var(--color-text-primary)" }} className="text-xl font-semibold mb-2">{val.title}</h3>
                <p style={{ color: "var(--color-text-secondary)" }}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center space-y-12">
        <h2 style={{ color: "var(--color-text-primary)" }} className="text-4xl font-bold">Meet Our Team</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, i) => (
            <div key={i} className="rounded-3xl p-6 shadow-md hover:-translate-y-2 transition-transform duration-300">
              <Image src={member.image} alt={member.name} width={128} height={128} className="mx-auto rounded-full object-cover mb-4" />
              <h3 style={{ color: "var(--color-text-primary)" }} className="text-xl font-semibold">{member.name}</h3>
              <p style={{ color: "var(--color-text-secondary)" }}>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-12">
          <h2 style={{ color: "var(--color-text-primary)" }} className="text-4xl font-bold">Our Achievements</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((ach, i) => (
              <div key={i} className="rounded-3xl p-6 shadow-md hover:scale-105 transition-transform duration-300" style={{ backgroundColor: isDark ? "var(--color-card)" : "#f0f9f9" }}>
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gray-200 dark:bg-gray-700 mb-4 mx-auto">{ach.icon}</div>
                <h3 style={{ color: "var(--color-text-primary)" }} className="text-xl font-semibold">{ach.title}</h3>
                <p style={{ color: "var(--color-text-secondary)" }} className="mt-2">{ach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center space-y-12">
        <h2 style={{ color: "var(--color-text-primary)" }} className="text-4xl font-bold">Testimonials</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((test, i) => (
            <div key={i} className="rounded-2xl p-6 shadow-md">
              <p style={{ color: "var(--color-text-secondary)" }}>"{test.feedback}"</p>
              <h4 style={{ color: "var(--color-text-primary)" }} className="mt-4 font-semibold">{test.name}</h4>
              <p style={{ color: "var(--color-text-secondary)" }}>{test.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Alumni Spotlight */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-12">
          <h2 style={{ color: "var(--color-text-primary)" }} className="text-4xl font-bold">Alumni Spotlight</h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {alumni.map((al, i) => (
              <div key={i} className="rounded-2xl p-6 shadow-md">
                <Image src={al.image} alt={al.name} width={128} height={128} className="mx-auto rounded-full object-cover mb-4" />
                <h3 style={{ color: "var(--color-text-primary)" }} className="text-xl font-semibold">{al.name}</h3>
                <p style={{ color: "var(--color-text-secondary)" }}>{al.achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Engagement */}
      <section className="py-24 max-w-7xl mx-auto px-6 space-y-12">
        {community.map((com, i) => (
          <div key={i} className="grid md:grid-cols-2 gap-12 items-center">
            {i % 2 === 0 ? (
              <>
                <div className="overflow-hidden rounded-3xl shadow-md">
                  <Image src={com.image} alt={com.title} width={800} height={500} className="object-cover hover:scale-105 transition-transform w-full h-full" />
                </div>
                <div className="space-y-6">
                  <h2 style={{ color: "var(--color-text-primary)" }} className="text-4xl font-bold">{com.title}</h2>
                  <p style={{ color: "var(--color-text-secondary)" }} className                   ="text-lg">{com.desc}</p>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-6">
                  <h2 style={{ color: "var(--color-text-primary)" }} className="text-4xl font-bold">{com.title}</h2>
                  <p style={{ color: "var(--color-text-secondary)" }} className="text-lg">{com.desc}</p>
                </div>
                <div className="overflow-hidden rounded-3xl shadow-md">
                  <Image src={com.image} alt={com.title} width={800} height={500} className="object-cover hover:scale-105 transition-transform w-full h-full" />
                </div>
              </>
            )}
          </div>
        ))}
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-teal-600 dark:bg-teal-800 text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Our Community</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          Be part of a growing tech education network, connect with students, alumni, and professionals.
        </p>
        <button
          className="px-8 py-4 bg-white text-teal-600 font-semibold rounded-full hover:bg-gray-100 transition"
        >
          Get Started <ArrowRight className="inline ml-2 h-5 w-5" />
        </button>
      </section>

      <Footer />
    </main>
  );
}

