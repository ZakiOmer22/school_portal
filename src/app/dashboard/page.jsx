"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { auth, db } from "../../firebase";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import LoaderJSON from "../../assets/loading.json";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function DashboardRedirect() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [redirectMessage, setRedirectMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setError("You are not logged in.");
        setLoading(false);
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (!userDoc.exists()) {
          setError("User not found in database.");
          setLoading(false);
          return;
        }

        const userData = userDoc.data();

        let path = "";
        switch (userData.role) {
          case "admin":
            path = "/dashboard/admin";
            break;
          case "teacher":
            path = "/dashboard/teacher";
            break;
          case "student":
            path = "/dashboard/student";
            break;
          case "parent":
            path = "/dashboard/parent";
            break;
          default:
            setError("Unknown user role.");
            setLoading(false);
            return;
        }

        // Show redirect message
        setRedirectMessage(`Redirecting to ${userData.role.charAt(0).toUpperCase() + userData.role.slice(1)} Dashboard...`);

        // Wait 2 seconds before redirecting
        setTimeout(() => {
          router.replace(path);
        }, 2000);

      } catch (err) {
        console.error("Failed to fetch user data:", err);
        setError("Failed to fetch user data.");
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
        <LottiePlayer
          autoplay
          loop
          src={LoaderJSON}
          style={{ height: 300, width: 300 }}
        />
        {redirectMessage ? (
          <p className="text-center mt-4 text-[var(--color-text-primary)]">{redirectMessage}</p>
        ) : (
          <p className="text-center mt-4 text-[var(--color-text-primary)]">Checking your role...</p>
        )}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)]">
        <h1 className="text-5xl font-bold mb-4">🚫 Access Denied</h1>
        <p className="text-lg mb-4">{error}</p>
        <button
          onClick={() => router.replace("/auth/login")}
          className="px-6 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-secondary)] transition"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return null;
}
