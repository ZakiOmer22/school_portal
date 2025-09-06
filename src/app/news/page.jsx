"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight, Calendar, MessageCircle, HelpCircle } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Loader from "../../assets/loading.json";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function NewsPage() {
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

  const newsArticles = [
    { title: "School Achieves Global Recognition", date: "Aug 30, 2025", image: "https://picsum.photos/id/1041/600/400" },
    { title: "New Science Lab Opens", date: "Sep 5, 2025", image: "https://picsum.photos/id/1042/600/400" },
    { title: "Student Art Exhibition 2025", date: "Sep 10, 2025", image: "https://picsum.photos/id/1043/600/400" },
  ];

  const featuredStory = {
    title: "Our Students Shine in International Competition",
    desc: "Several of our students have won awards at the recent international science and technology competition, highlighting our school’s dedication to excellence.",
    image: "https://picsum.photos/id/1050/1200/600",
  };

  const faqs = [
    { q: "How often is news updated?", a: "Our news section is updated weekly with important events and announcements." },
    { q: "Can I subscribe for updates?", a: "Yes, use the newsletter subscription form below to get all updates in your inbox." },
  ];

  return (
    <main className="transition-colors duration-300 bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
      <Header isDark={isDark} onToggleDark={toggleDark} />

      {/* Hero */}
      <section className="relative h-[500px] flex items-center justify-center">
        <Image src="https://picsum.photos/id/1060/1600/500" alt="News Hero" fill className="object-cover" />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 bg-black/30">
          <h1 className="text-5xl md:text-6xl font-bold drop-shadow-lg mb-4 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
            School News & Updates
          </h1>
          <p className="max-w-3xl text-lg md:text-xl text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">
            Stay informed with the latest events, achievements, and announcements.
          </p>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
          Latest News
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {newsArticles.map((news, i) => (
            <div key={i} className="bg-[var(--color-card)] dark:bg-[var(--color-card)] rounded-3xl shadow-md overflow-hidden hover:scale-105 transition-transform">
              <Image src={news.image} alt={news.title} width={600} height={400} className="object-cover w-full h-48" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{news.title}</h3>
                <p className="text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">{news.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Story */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <div className="md:flex md:items-center md:gap-12">
          <div className="md:w-1/2">
            <Image src={featuredStory.image} alt={featuredStory.title} width={1200} height={600} className="rounded-3xl shadow-md" />
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <h2 className="text-4xl font-bold mb-4 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">{featuredStory.title}</h2>
            <p className="text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">{featuredStory.desc}</p>
            <button className="mt-6 px-6 py-3 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white rounded-full font-semibold hover:scale-105 transition">
              Read More <ArrowRight className="inline ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-28 max-w-7xl mx-auto px-6 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white text-center">
        <h2 className="text-4xl font-extrabold mb-6">Subscribe for Updates</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          Get the latest news, events, and announcements directly to your inbox.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
          <input type="email" placeholder="Enter your email" className="px-4 py-3 rounded-full flex-1 text-black" />
          <button className="px-6 py-3 bg-white text-[var(--color-primary)] dark:text-[var(--color-secondary)] font-semibold rounded-full hover:bg-gray-100 transition">
            Subscribe
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">FAQs</h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[var(--color-card)] dark:bg-[var(--color-card)] shadow-md hover:shadow-lg transition">
              <h3 className="flex items-center text-xl font-semibold mb-2">
                <HelpCircle className="h-6 w-6 text-[var(--color-primary)] dark:text-[var(--color-secondary)] mr-2" />
                {faq.q}
              </h3>
              <p className="text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="py-28 max-w-7xl mx-auto px-6 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white text-center">
        <h2 className="text-4xl font-extrabold mb-6">Contact News Office</h2>
        <p className="mb-6 text-lg">Have questions or tips? Reach out to our news office directly.</p>
        <div className="flex justify-center items-center space-x-3">
          <MessageCircle className="h-6 w-6" />
          <span>news@ourschool.com</span>
        </div>
      </section>

      <Footer />
    </main>
  );
}
