"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  GraduationCap,
  Laptop,
  Network,
  Play,
  School,
  ShieldCheck,
  Star,
  Users,
  FileText,
  Calendar,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";


export default function HomePage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const stored = localStorage.getItem("theme:dark") === "true";
    const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const enableDark = stored ?? prefers;
    if (enableDark) root.classList.add("dark");
    setIsDark(root.classList.contains("dark"));
  }, []);

  const toggleDark = () => {
    const root = document.documentElement;
    root.classList.toggle("dark");
    const val = root.classList.contains("dark");
    setIsDark(val);
    localStorage.setItem("theme:dark", String(val));
  };

  return (
    <main className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-primary)]">
      <Header isDark={isDark} onToggleDark={toggleDark} />

      {/* HERO */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-sm font-medium tracking-wide text-[var(--color-secondary)] mb-3">
              School Portal
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight">
              Let's Create a Brilliant
              <br />
              Future with Our School
            </h1>
            <p className="mt-4 text-[var(--color-text-secondary)] max-w-xl">
              School Portal is a technology high school that is committed to
              providing high quality education and implementing IT-based
              curriculum.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="admission"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                style={{ background: "var(--color-accent-gradient)" }}
              >
                Join with us <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)]"
              >
                Get to know more
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <Stat number="60+" label="Teachers" />
              <Stat number="2.5k" label="Students" />
              <Stat number="A+" label="Accreditation" />
            </div>
          </div>

          <div className="relative w-full h-[320px] lg:h-[400px]">
            <div className="absolute inset-0 rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-2">
              <div className="h-full w-full rounded-xl overflow-hidden bg-gradient-to-br from-white/40 to-[var(--color-card)] dark:from-white/5 dark:to-[var(--color-card)]">
                <img
                  src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1600&auto=format&fit=crop"
                  alt="Students using computers"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[var(--color-primary)]/95 dark:bg-[var(--color-primary)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center justify-center gap-6 text-white">
            <PartnerOracle />
            <PartnerPython />
            <PartnerCisco />
            <PartnerMicrosoft />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14"
        id="features"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_.85fr] gap-10 items-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold">
              Choose a Quality School for a Bright Future
            </h2>
            <p className="mt-3 text-[var(--color-text-secondary)] max-w-2xl">
              School Portal is a technology high school that is committed to
              providing high quality education and implementing IT-based
              curriculum.
            </p>
          </div>
          <div className="flex items-start justify-end">
            <a
              href="why"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm font-medium hover:bg-[var(--color-card)]"
            >
              Why us <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<School className="h-5 w-5" />}
            title={
              <>
                <span className="text-[var(--color-primary)]">
                  Students will be
                </span>{" "}
                guided
              </>
            }
            description="by the teacher to grow and develop. The students can become graduates who are competent in the field of IT."
          />
          <FeatureCard
            icon={<Award className="h-5 w-5" />}
            title={
              <>
                <span className="text-[var(--color-primary)]">
                  Students are
                </span>{" "}
                mentally equipped to have big dreams
              </>
            }
            description="The students can become graduates who are competent in the field of IT."
          />
          <FeatureCard
            icon={<ShieldCheck className="h-5 w-5" />}
            title={
              <>
                <span className="text-[var(--color-primary)]">Beneficial</span>{" "}
                for many people
              </>
            }
            description="The students can become graduates who are competent in the field of IT."
          />
          <FeatureCard
            icon={<Users className="h-5 w-5" />}
            title={<>Friendly, collaborative community</>}
            description="Learn with peers, mentors and industry teachers across tracks."
          />
        </div>
      </section>

      {/* SUBJECTS (dark section) */}
      <section className="py-16 bg-[var(--color-text-primary)]/95 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl sm:text-3xl font-semibold">
            Upgrade Your Skill, Upgrade Your Life
          </h3>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-10 items-start">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <SubjectItem
                index="01"
                title="Programming"
                desc="Learn programming languages with teachers who are experts in their fields and get national & international certifications."
                icon={<Laptop className="h-4 w-4" />}
              />
              <SubjectItem
                index="02"
                title="Networking"
                desc="Students will explore networking fields such as Proxy, Cisco, and Ubiquiti guided by teachers who are experts in their fields."
                icon={<Network className="h-4 w-4" />}
              />
              <SubjectItem
                index="03"
                title="Internet of Things"
                desc="Learn how the internet of things in depth which will be guided by a professional teacher."
                icon={<Cpu className="h-4 w-4" />}
              />
              <SubjectItem
                index="04"
                title="Computer Assembly"
                desc="Learn how to assemble computers with experts and learn maintenance best practices."
                icon={<BookOpen className="h-4 w-4" />}
              />
            </div>
            <div className="relative h-[380px] lg:h-[420px]">
              <div className="absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-2">
                <div className="h-full w-full overflow-hidden rounded-xl">
                  <img
                    src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1600&auto=format&fit=crop"
                    alt="Laptop with code"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROFILE VIDEOS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div>
          <h3 className="text-2xl sm:text-3xl font-semibold">
            Discover Our Awesome School Profile Videos
          </h3>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <VideoCard
            image="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1600&auto=format&fit=crop"
            title="Campus Tour"
          />
          <VideoCard
            image="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1600&auto=format&fit=crop"
            title="Student Life"
          />
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          <button
            aria-label="previous"
            className="h-9 w-9 rounded-full grid place-items-center border border-[var(--color-border)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            aria-label="next"
            className="h-9 w-9 rounded-full grid place-items-center border border-[var(--color-border)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-10">
        <div className="text-center">
          <h3 className="text-2xl sm:text-3xl font-semibold">
            What Alumni Say About Our School
          </h3>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <TestimonialCard
            name="Jacob Hopper"
            role="Alumni – Boston City College"
            text="I'm incredibly grateful for the transformative experience I had at School Portal. The teamwork and practical projects helped build real skills."
            rating={5}
          />
          <TestimonialCard
            name="Esther Howard"
            role="CISO – Company"
            text="The curriculum covered a wide range of IT topics, from programming and networking to cybersecurity. Thoughtfully designed and industry-aligned."
            rating={5}
          />
          <TestimonialCard
            name="Lucas Brigham"
            role="CTO – Company"
            text="School Portal played a pivotal role in shaping my career and gave me the confidence to excel in the ever-evolving world of technology."
            rating={5}
          />
          <TestimonialCard
            name="Wheeler Stephanson"
            role="UP University"
            text="It has been a fantastic resource, from alumni gatherings to mentorship with my peers and seniors."
            rating={5}
          />
        </div>

        <div className="mt-6 flex justify-center">
          <a
            href="more"
            className="text-sm font-semibold text-[var(--color-primary)]"
          >
            Read more
          </a>
        </div>
      </section>

      {/* ADMISSIONS PROCESS */}
      <section
        id="admission"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14"
      >
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-semibold">
            Admission Process
          </h3>
          <p className="mt-3 text-[var(--color-text-secondary)]">
            A simple 4-step process to become part of School Portal.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-6">
          <StepCard
            step="01"
            icon={<FileText className="h-5 w-5" />}
            title="Register Online"
            desc="Fill out the online application form with required details."
          />
          <StepCard
            step="02"
            icon={<CheckCircle2 className="h-5 w-5" />}
            title="Entrance Test"
            desc="Take the admission test to evaluate your basic skills."
          />
          <StepCard
            step="03"
            icon={<Users className="h-5 w-5" />}
            title="Interview"
            desc="Selected students will be called for a personal interview."
          />
          <StepCard
            step="04"
            icon={<GraduationCap className="h-5 w-5" />}
            title="Enrollment"
            desc="Complete enrollment and start your journey at School Portal."
          />
        </div>
      </section>

      {/* LATEST NEWS / BLOG */}
      <section
        id="news"
        className="py-16 bg-[var(--color-card)] border-t border-[var(--color-border)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-semibold">
              Latest News & Events
            </h3>
            <p className="mt-3 text-[var(--color-text-secondary)]">
              Stay updated with our school’s latest announcements, activities,
              and achievements.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <NewsCard
              image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop"
              title="Annual Tech Fest 2025"
              date="March 10, 2025"
              desc="Our students showcased projects in AI, IoT, and Cybersecurity at the annual Tech Fest."
            />
            <NewsCard
              image="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop"
              title="School Portal Wins Coding Contest"
              date="Feb 18, 2025"
              desc="Team UP secured first place in the inter-school coding competition with innovative solutions."
            />
            <NewsCard
              image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop"
              title="New Computer Lab Inauguration"
              date="Jan 5, 2025"
              desc="We opened a state-of-the-art computer lab to support programming and networking courses."
            />
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="py-12 bg-[var(--color-text-primary)]/95 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <h4 className="text-2xl lg:text-3xl font-semibold">
              Ready to join with us?
            </h4>
            <a
              href="get-started"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
              style={{ background: "var(--color-accent-gradient)" }}
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

/* -------------------- Reusable Cards -------------------- */
function StepCard({ step, icon, title, desc }) {
  return (
    <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] mb-4">
        {icon}
      </div>
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{desc}</p>
      <p className="mt-3 text-xs font-semibold text-[var(--color-secondary)]">
        Step {step}
      </p>
    </div>
  );
}

function NewsCard({ image, title, date, desc }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] flex flex-col">
      <div className="h-40 w-full overflow-hidden">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] mb-2">
          <Calendar className="h-3.5 w-3.5" /> {date}
        </div>
        <h4 className="font-semibold">{title}</h4>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)] flex-grow">
          {desc}
        </p>
        <a
          href="read-more"
          className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)]"
        >
          Read more <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

function Stat({ number, label }) {
  return (
    <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-5">
      <p className="text-2xl font-semibold">{number}</p>
      <p className="text-sm text-[var(--color-text-secondary)]">{label}</p>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-5">
      <div className="h-9 w-9 rounded-lg grid place-items-center text-[var(--color-primary)] bg-[var(--color-primary)]/10 mb-3">
        {icon}
      </div>
      <h4 className="font-medium leading-snug">{title}</h4>
      <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
        {description}
      </p>
      <div className="mt-4">
        <a
          href="more"
          className="inline-flex items-center gap-1 text-[var(--color-primary)] text-sm font-semibold"
        >
          Learn more <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

function SubjectItem({ index, title, desc, icon }) {
  return (
    <div className="rounded-2xl bg-white/5 p-5 border border-white/10">
      <div className="flex items-center gap-2 text-white/80 text-xs">
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-white/10 font-semibold">
          {index}
        </span>
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white/10">
          {icon}
        </span>
      </div>
      <h5 className="mt-3 font-semibold">{title}</h5>
      <p className="mt-2 text-sm text-white/80 leading-relaxed">{desc}</p>
    </div>
  );
}

function VideoCard({ image, title }) {
  return (
    <div className="relative h-[260px] sm:h-[300px] rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)]">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button className="absolute inset-0 grid place-items-center">
        <span className="h-12 w-12 rounded-full grid place-items-center bg-white/90 text-[var(--color-primary)] shadow">
          <Play className="h-5 w-5" />
        </span>
      </button>
    </div>
  );
}

function TestimonialCard({ name, role, text, rating = 5 }) {
  return (
    <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-5 flex flex-col gap-3">
      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
        {text}
      </p>
      <div className="flex items-center gap-2 text-yellow-500">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <div className="flex items-center gap-3 pt-2">
        <span className="h-9 w-9 rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)] grid place-items-center font-semibold">
          {name.charAt(0)}
        </span>
        <div>
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">{role}</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------- Partner Logos (inline SVG) -------------------- */
function PartnerOracle() {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="112"
        height="24"
        viewBox="0 0 112 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-90"
      >
        <rect
          x="1"
          y="6"
          width="110"
          height="12"
          rx="6"
          stroke="white"
          strokeWidth="2"
          opacity="0.6"
        />
        <text
          x="56"
          y="16"
          textAnchor="middle"
          fontSize="12"
          fill="white"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          ORACLE
        </text>
      </svg>
    </div>
  );
}

function PartnerPython() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="112"
        height="24"
        viewBox="0 0 112 24"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-90"
      >
        <rect
          x="1"
          y="6"
          width="110"
          height="12"
          rx="6"
          stroke="white"
          strokeWidth="2"
          opacity="0.6"
        />
        <text
          x="56"
          y="16"
          textAnchor="middle"
          fontSize="12"
          fill="white"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          python
        </text>
      </svg>
    </div>
  );
}

function PartnerCisco() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="112"
        height="24"
        viewBox="0 0 112 24"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-90"
      >
        <rect
          x="1"
          y="6"
          width="110"
          height="12"
          rx="6"
          stroke="white"
          strokeWidth="2"
          opacity="0.6"
        />
        <text
          x="56"
          y="16"
          textAnchor="middle"
          fontSize="12"
          fill="white"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          cisco
        </text>
      </svg>
    </div>
  );
}

function PartnerMicrosoft() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="140"
        height="24"
        viewBox="0 0 140 24"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-90"
      >
        <rect
          x="1"
          y="6"
          width="138"
          height="12"
          rx="6"
          stroke="white"
          strokeWidth="2"
          opacity="0.6"
        />
        <text
          x="70"
          y="16"
          textAnchor="middle"
          fontSize="12"
          fill="white"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          Microsoft
        </text>
      </svg>
    </div>
  );
}
