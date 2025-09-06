"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "../../../firebase";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import dynamic from "next/dynamic";

// Dynamically import Lottie Player to avoid SSR issues
const Player = dynamic(
  () => import("@lottiefiles/react-lottie-player").then(mod => mod.Player),
  { ssr: false }
);

// Lottie JSON
import Loader from "../../../assets/loading.json";
import AccessDeniedAnim from "../../../assets/access_denied.json";

export default function DashboardSkeleton({ children }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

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

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/auth/login");
        return;
      }
      try {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (!userDoc.exists()) throw new Error("User not found");
        setIsAdmin(userDoc.data().role === "admin");
      } catch (err) {
        console.error(err);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
        <Player autoplay loop src={Loader} style={{ height: 400, width: 400 }} />
        <p className="text-[var(--color-text-primary)] mt-4">Checking permissions...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
        <Player autoplay loop={false} src={AccessDeniedAnim} style={{ height: 450, width: 450 }} />
        <h1 className="text-4xl font-bold text-[var(--color-text-primary)] mt-4 mb-2">Access Denied</h1>
        <p className="text-lg text-[var(--color-text-secondary)] mb-4">
          You do not have permission to access this page.
        </p>
        <button
          onClick={() => router.replace("/auth/login")}
          className="px-6 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-secondary)] transition"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
      <AdminSidebar collapsed={sidebarCollapsed} onToggleCollapse={toggleSidebar} />
      <div className="flex-1 flex flex-col">
        <AdminHeader
          isDark={isDark}
          toggleDark={toggleDark}
          onToggleSidebar={toggleSidebar}
          sidebarCollapsed={sidebarCollapsed}
        />
        <main
          className={`flex-1 p-6 sm:p-8 transition-all duration-300 mt-16 ${sidebarCollapsed ? "ml-20" : "ml-64"}`}
        >
          {/* Pass isDark as a prop to children */}
          {typeof children === "function" ? children({ isDark }) : children}
        </main>
      </div>
    </div>
  );
}
