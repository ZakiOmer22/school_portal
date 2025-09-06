"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import {
  auth,
  googleProvider,
  facebookProvider,
  twitterProvider,
  GithubProvider,
} from "../../../firebase";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  RecaptchaVerifier,
} from "firebase/auth";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaTwitter, FaGithub } from "react-icons/fa";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import LoaderJSON from "../../../assets/loading.json";

const LottiePlayer = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false }
);

export default function LoginPage() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Dark mode setup
    const root = document.documentElement;
    const stored = localStorage.getItem("theme:dark");
    if (stored === "true") root.classList.add("dark");
    else if (stored === "false") root.classList.remove("dark");
    else if (window.matchMedia("(prefers-color-scheme: dark)").matches)
      root.classList.add("dark");
    setIsDark(root.classList.contains("dark"));

    // Loader
    const timer = setTimeout(() => setLoading(false), 1500);

    // Setup reCAPTCHA (visible, dev/testing enabled)
    if (!window.recaptchaVerifier && auth) {
      try {
        window.recaptchaVerifier = new RecaptchaVerifier(
          "recaptcha-container",
          {
            size: "normal",
            callback: (response) => console.log("reCAPTCHA solved", response),
            "expired-callback": () => console.log("reCAPTCHA expired"),
            appVerificationDisabledForTesting: true, // dev only
          },
          auth
        );

        window.recaptchaVerifier.render().then((widgetId) => {
          console.log("reCAPTCHA widget ID:", widgetId);
        });
      } catch (e) {
        console.error("reCAPTCHA setup failed", e);
      }
    }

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

  const handleEmailOrPhoneLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!identifier || !password) {
      setError("Please enter email/phone and password.");
      setLoading(false);
      return;
    }

    try {
      if (identifier.includes("@")) {
        await signInWithEmailAndPassword(auth, identifier, password);
      } else {
        setError("Phone login requires Firebase Phone Auth setup.");
        setLoading(false);
        return;
      }
      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Login failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setLoading(true);
    setError("");
    try {
      await signInWithPopup(auth, provider);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Social login failed.");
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
          <h1 className="text-3xl font-bold text-center mb-4">Login</h1>

          {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

          <form onSubmit={handleEmailOrPhoneLogin} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Email or Phone</label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                placeholder="you@example.com or +123456789"
                className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition"
              />
            </div>

            <div className="relative">
              <label className="block text-sm mb-1">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="********"
                className="w-full px-4 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] dark:bg-[var(--color-bg)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-[var(--color-text-secondary)]"
              >
                {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
              </button>
            </div>

            {/* CAPTCHA */}
            <div id="recaptcha-container" className="my-4"></div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-[var(--color-primary)] text-white font-semibold rounded-lg hover:bg-[var(--color-secondary)] transition"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="my-4 flex items-center gap-2">
            <span className="flex-grow border-t border-[var(--color-border)]"></span>
            <span className="text-sm text-[var(--color-text-secondary)]">OR</span>
            <span className="flex-grow border-t border-[var(--color-border)]"></span>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => handleSocialLogin(googleProvider)}
              className="w-full flex items-center justify-center gap-2 py-2 border border-[var(--color-border)] rounded-lg hover:bg-[var(--color-primary)] hover:text-white transition"
            >
              <FcGoogle className="h-5 w-5" /> Continue with Google
            </button>

            <button
              onClick={() => handleSocialLogin(facebookProvider)}
              className="w-full flex items-center justify-center gap-2 py-2 border border-[var(--color-border)] rounded-lg hover:bg-blue-600 hover:text-white transition"
            >
              <FaFacebookF className="h-5 w-5" /> Continue with Facebook
            </button>

            <button
              onClick={() => handleSocialLogin(twitterProvider)}
              className="w-full flex items-center justify-center gap-2 py-2 border border-[var(--color-border)] rounded-lg hover:bg-blue-400 hover:text-white transition"
            >
              <FaTwitter className="h-5 w-5" /> Continue with Twitter
            </button>

            <button
              onClick={() => handleSocialLogin(GithubProvider)}
              className="w-full flex items-center justify-center gap-2 py-2 border border-[var(--color-border)] rounded-lg hover:bg-gray-800 hover:text-white transition"
            >
              <FaGithub className="h-5 w-5" /> Continue with GitHub
            </button>
          </div>

          <p className="text-center text-sm text-[var(--color-text-secondary)] mt-4">
            Don't have an account?{" "}
            <a href="/auth/register" className="text-[var(--color-primary)] hover:underline">
              Register here
            </a>
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
