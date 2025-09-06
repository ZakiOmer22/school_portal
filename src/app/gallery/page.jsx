// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { auth, db } from "../../../firebase";
// import { doc, getDoc } from "firebase/firestore";
// import { onAuthStateChanged } from "firebase/auth";
// import AdminSidebar from "./AdminSidebar";
// import AdminHeader from "./AdminHeader";
// import { Player } from "@lottiefiles/react-lottie-player";

// // Import your Lottie JSON files
// import Loader from "../../assets/loading.json";
// import AccessDeniedAnim from "../../assets/access_denied.json";

// export default function DashboardSkeleton({ children }) {
//   const router = useRouter();
//   const [loading, setLoading] = useState(true);
//   const [isAdmin, setIsAdmin] = useState(false);
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const [isDark, setIsDark] = useState(false);

//   const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

//   const toggleDark = () => {
//     const root = document.documentElement;
//     if (isDark) {
//       root.classList.remove("dark");
//       localStorage.setItem("theme:dark", "false");
//     } else {
//       root.classList.add("dark");
//       localStorage.setItem("theme:dark", "true");
//     }
//     setIsDark(!isDark);
//   };

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (user) => {
//       if (!user) {
//         router.replace("/auth/login");
//         return;
//       }
//       try {
//         const userDoc = await getDoc(doc(db, "users", user.uid));
//         if (!userDoc.exists()) throw new Error("User not found");
//         setIsAdmin(userDoc.data().role === "admin");
//       } catch (err) {
//         console.error(err);
//         setIsAdmin(false);
//       } finally {
//         setLoading(false);
//       }
//     });
//     return () => unsubscribe();
//   }, [router]);

//   if (loading) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
//         <Player autoplay loop src={Loader} style={{ height: 200, width: 200 }} />
//         <p className="text-[var(--color-text-primary)] mt-4">Checking permissions...</p>
//       </div>
//     );
//   }

//   if (!isAdmin) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
//         <Player autoplay loop={false} src={AccessDeniedAnim} style={{ height: 250, width: 250 }} />
//         <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mt-4 mb-2">Access Denied</h1>
//         <p className="text-lg text-[var(--color-text-secondary)] mb-4">
//           You do not have permission to access this page.
//         </p>
//         <button
//           onClick={() => router.replace("/auth/login")}
//           className="px-6 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-secondary)] transition"
//         >
//           Go to Login
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="flex min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
//       <AdminSidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleSidebar} />
//       <div className="flex-1 flex flex-col">
//         <AdminHeader
//           isDark={isDark}
//           toggleDark={toggleDark}
//           onToggleSidebar={toggleSidebar}
//           sidebarCollapsed={sidebarCollapsed}
//         />
//         <main
//           className={`flex-1 p-6 sm:p-8 transition-all duration-300 mt-16 ${
//             sidebarCollapsed ? "ml-20" : "ml-64"
//           }`}
//         >
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowRight, HelpCircle, MessageCircle } from "lucide-react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Loader from "../../assets/loading.json";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function GalleryPage() {
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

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

  const categories = ["All", "Events", "Sports", "Art", "Science"];

  const galleryImages = [
    { src: "https://picsum.photos/id/1011/600/400", category: "Events" },
    { src: "https://picsum.photos/id/1012/600/400", category: "Sports" },
    { src: "https://picsum.photos/id/1013/600/400", category: "Art" },
    { src: "https://picsum.photos/id/1015/600/400", category: "Science" },
    { src: "https://picsum.photos/id/1016/600/400", category: "Events" },
    { src: "https://picsum.photos/id/1020/600/400", category: "Sports" },
    { src: "https://picsum.photos/id/1024/600/400", category: "Art" },
    { src: "https://picsum.photos/id/1025/600/400", category: "Science" },
  ];

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const featuredAlbum = {
    title: "Spring Art & Science Exhibition",
    desc: "A showcase of our students' creativity in art and innovative projects in science. Witness the talent and passion of our young minds.",
    image: "https://picsum.photos/id/1055/1200/600",
  };

  const faqs = [
    { q: "How often is the gallery updated?", a: "We update our gallery monthly with new photos from events and activities." },
    { q: "Can I download images?", a: "Most images are for viewing only, please contact the school for permissions." },
  ];

  return (
    <main className="transition-colors duration-300 bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
      <Header isDark={isDark} onToggleDark={toggleDark} />

      {/* Hero */}
      <section className="relative h-[500px] flex items-center justify-center">
        <Image src="https://picsum.photos/id/1065/1600/500" alt="Gallery Hero" fill className="object-cover" />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4 bg-black/30">
          <h1 className="text-5xl md:text-6xl font-bold drop-shadow-lg mb-4 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">
            School Gallery
          </h1>
          <p className="max-w-3xl text-lg md:text-xl text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">
            Explore the moments, events, and memories captured at our school.
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-12 max-w-7xl mx-auto px-6 text-center">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                activeCategory === cat
                  ? "bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white"
                  : "bg-[var(--color-card)] dark:bg-[var(--color-card)] text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)] border border-[var(--color-border)] dark:border-[var(--color-border)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-6 max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredImages.map((img, i) => (
            <div key={i} className="overflow-hidden rounded-2xl shadow-md hover:scale-105 transition-transform relative">
              <Image src={img.src} alt={`Gallery Image ${i+1}`} width={600} height={400} className="object-cover w-full h-48" />
              <span className="absolute bottom-2 left-2 bg-black/50 text-white text-sm px-2 py-1 rounded">{img.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Album */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <div className="md:flex md:items-center md:gap-12">
          <div className="md:w-1/2">
            <Image src={featuredAlbum.image} alt={featuredAlbum.title} width={1200} height={600} className="rounded-3xl shadow-md" />
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <h2 className="text-4xl font-bold mb-4 text-[var(--color-primary)] dark:text-[var(--color-secondary)]">{featuredAlbum.title}</h2>
            <p className="text-[var(--color-text-secondary)] dark:text-[var(--color-text-primary)]">{featuredAlbum.desc}</p>
            <button className="mt-6 px-6 py-3 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white rounded-full font-semibold hover:scale-105 transition">
              View Album <ArrowRight className="inline ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-28 max-w-7xl mx-auto px-6 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] text-white text-center">
        <h2 className="text-4xl font-extrabold mb-6">Stay Updated</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          Subscribe to our newsletter to get the latest gallery updates and school news.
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
        <h2 className="text-4xl font-extrabold mb-6">Contact Gallery Office</h2>
        <p className="mb-6 text-lg">Have questions or want to share photos? Reach out to our gallery office directly.</p>
        <div className="flex justify-center items-center space-x-3">
          <MessageCircle className="h-6 w-6" />
          <span>gallery@ourschool.com</span>
        </div>
      </section>

      <Footer />
    </main>
  );
}
