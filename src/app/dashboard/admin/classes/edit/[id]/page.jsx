"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import DashboardSkeleton from "../../../../../../components/dashboard/admin/dashboardSkelaton";
import { db } from "../../../../../../firebase";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { toast, Toaster } from "react-hot-toast";

export default function EditClassPage({ params: paramsPromise }) {
  const router = useRouter();
  const params = use(paramsPromise);
  const { id } = params;

  const [name, setName] = useState("");
  const [teacher, setTeacher] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchClass() {
      setFetching(true);
      setError("");
      try {
        const classDoc = await getDoc(doc(db, "classes", id));
        if (!classDoc.exists()) {
          setError("Class not found.");
          return;
        }
        const data = classDoc.data();
        setName(data.name || "");
        setTeacher(data.teacher || "");
        setDescription(data.description || "");
      } catch (err) {
        console.error("Error fetching class:", err);
        setError("Failed to fetch class data.");
      } finally {
        setFetching(false);
      }
    }
    fetchClass();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Class name is required.");
      return;
    }
    setLoading(true);
    try {
      await updateDoc(doc(db, "classes", id), {
        name: name.trim(),
        teacher: teacher.trim(),
        description: description.trim(),
        updatedAt: serverTimestamp(),
      });
      toast.success("Class updated successfully");
      router.push("/dashboard/admin/classes");
    } catch (err) {
      console.error("Failed to update class:", err);
      toast.error("Failed to update class.");
    } finally {
      setLoading(false);
    }
  }

  if (fetching) {
    return (
      <DashboardSkeleton>
        <div className="p-6 text-[var(--color-text-secondary)]">Loading class data...</div>
      </DashboardSkeleton>
    );
  }

  return (
    <DashboardSkeleton>
      <Toaster position="top-right" />
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">
            Edit Class
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-1">
            Update the class details.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-[var(--color-card)] rounded-lg shadow p-6 border border-[var(--color-border)]">
          {error && (
            <div className="mb-4 text-red-500 text-sm bg-red-100 p-2 rounded">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-[var(--color-text-secondary)] text-sm mb-1">
                Class Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-[var(--color-border)] rounded bg-[var(--color-bg)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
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
                className="w-full px-3 py-2 border border-[var(--color-border)] rounded bg-[var(--color-bg)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
            </div>

            <div>
              <label className="block text-[var(--color-text-secondary)] text-sm mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 border border-[var(--color-border)] rounded bg-[var(--color-bg)] text-[var(--color-text-primary)] resize-none focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                rows={3}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 flex-wrap justify-end mt-4">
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
                {loading ? "Saving..." : "Update Class"}
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center text-md text-[var(--color-text-secondary)] mt-6">
          Powered by eALIF Team
        </div>
      </div>
    </DashboardSkeleton>
  );
}
