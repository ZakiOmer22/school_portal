"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardSkeleton from "../../../../../components/dashboard/admin/dashboardSkelaton";
import { db } from "../../../../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function AddClassPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [teacher, setTeacher] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(""); // toast message

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Class name is required.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "classes"), {
        name: name.trim(),
        teacher: teacher.trim(),
        description: description.trim(),
        createdAt: serverTimestamp(),
      });
      setToast("Class added successfully!");
      setTimeout(() => {
        router.push("/dashboard/admin/classes"); // redirect after toast
      }, 1200);
    } catch (err) {
      console.error("Failed to add class:", err);
      setError("Failed to add class.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardSkeleton>
      <div className="p-6 w-full max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
          Add New Class
        </h1>
        <p className="text-[var(--color-text-secondary)] mb-6">
          Fill in the details to create a new class.
        </p>

        <form
          onSubmit={handleSubmit}
          className="p-6 bg-[var(--color-card)] shadow-md rounded-lg space-y-4 border border-[var(--color-border)]"
        >
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div>
            <label className="block text-[var(--color-text-secondary)] text-sm mb-1">
              Class Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--color-border)] rounded bg-[var(--color-bg)] text-[var(--color-text-primary)]"
              required
            />
          </div>

          <div>
            <label className="block text-[var(--color-text-secondary)] text-sm mb-1">
              Teacher
            </label>
            <input
              type="text"
              value={teacher}
              onChange={(e) => setTeacher(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--color-border)] rounded bg-[var(--color-bg)] text-[var(--color-text-primary)]"
            />
          </div>

          <div>
            <label className="block text-[var(--color-text-secondary)] text-sm mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-[var(--color-border)] rounded bg-[var(--color-bg)] text-[var(--color-text-primary)] resize-none"
              rows={4}
            />
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 rounded border border-[var(--color-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-[var(--color-primary)] text-white rounded hover:opacity-90"
            >
              {loading ? "Saving..." : "Add Class"}
            </button>
          </div>
        </form>

        {/* Toaster notification */}
        {toast && (
          <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded shadow-lg animate-fadeInOut">
            {toast}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeInOut {
          0%, 100% { opacity: 0; transform: translateY(10px); }
          10%, 90% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInOut {
          animation: fadeInOut 1.2s ease forwards;
        }
      `}</style>
    </DashboardSkeleton>
  );
}
