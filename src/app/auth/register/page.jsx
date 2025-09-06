"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  auth,
  db,
  googleProvider,
  GithubProvider,
} from "../../../firebase";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import LoaderJSON from "../../../assets/loading.json";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function RegisterPage() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;
    const stored = localStorage.getItem("theme:dark");
    if (stored === "true") root.classList.add("dark");
    else if (stored === "false") root.classList.remove("dark");
    else if (window.matchMedia("(prefers-color-scheme: dark)").matches)
      root.classList.add("dark");
    setIsDark(root.classList.contains("dark"));

    const timer = setTimeout(() => setLoading(false), 1000);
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

  // Function to save user to Firestore
  const saveUserToFirestore = async (user, displayName, role) => {
    const userData = {
      uid: user.uid,
      name: displayName,
      email: user.email,
      role,
      createdAt: new Date(),
      isActive: true,
    };

    // 1. Save in users collection
    await setDoc(doc(db, "users", user.uid), userData);

    // 2. Save in role-specific collection
    switch (role) {
      case "admin":
        await setDoc(doc(db, "admins", user.uid), userData);
        break;
      case "teacher":
        await setDoc(doc(db, "teachers", user.uid), userData);
        break;
      case "student":
        await setDoc(doc(db, "students", user.uid), {
          ...userData,
          grade: "",
          section: "",
          rollNumber: null,
          classId: "",
          parentIds: [],
        });
        break;
      case "parent":
        await setDoc(doc(db, "parents", user.uid), {
          ...userData,
          children: [],
        });
        break;
      default:
        break;
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // 2. Update displayName
      await updateProfile(user, { displayName: name });

      // 3. Save in Firestore
      await saveUserToFirestore(user, name, role);

      // 4. Redirect
      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Registration failed.");
      setLoading(false);
    }
  };

  // Social login registration
  const handleSocialRegister = async (provider, chosenRole) => {
    setError("");
    setLoading(true);

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // If user already exists in Firestore, skip creation
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, {
        uid: user.uid,
        name: user.displayName || name,
        email: user.email,
        role: chosenRole,
        createdAt: new Date(),
        isActive: true,
      }, { merge: true });

      await saveUserToFirestore(user, user.displayName || name, chosenRole);

      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Social registration failed.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-bg)]">
        <LottiePlayer
          autoplay
          loop
          src={LoaderJSON}
          style={{ height: 300, width: 300 }}
        />
      </div>
    );
  }

  return (
    <main className="min-h-screen flex flex-col bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] transition-colors duration-300">
      <Header isDark={isDark} onToggleDark={toggleDark} />
      <div className="flex-grow flex items-center justify-center py-20 px-4">
        <div className="w-full max-w-md bg-[var(--color-card)] dark:bg-[var(--color-card)] p-8 rounded-2xl shadow-md">
          <h1 className="text-3xl font-bold text-center mb-4">Register</h1>

          {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="John Doe"
                className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="********"
                className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition"
              >
                <option value="admin">Admin</option>
                <option value="teacher">Teacher</option>
                <option value="student">Student</option>
                <option value="parent">Parent</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-[var(--color-primary)] text-white font-semibold rounded-lg hover:bg-[var(--color-secondary)] transition"
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>

          <div className="my-4 flex items-center gap-2">
            <span className="flex-grow border-t border-[var(--color-border)]"></span>
            <span className="text-sm text-[var(--color-text-secondary)]">OR</span>
            <span className="flex-grow border-t border-[var(--color-border)]"></span>
          </div>


          <p className="text-center text-sm text-[var(--color-text-secondary)] mt-4">
            Already have an account?{" "}
            <a href="/auth/login" className="text-[var(--color-primary)] hover:underline">
              Login here
            </a>
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
