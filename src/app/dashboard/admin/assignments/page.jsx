"use client";

import { useEffect, useState } from "react";
import {
  FiBook,
  FiEdit,
  FiTrash2,
  FiDownload,
  FiUpload,
  FiPrinter,
  FiSearch,
  FiPlus,
} from "react-icons/fi";
import DashboardSkeleton from "../../../../components/dashboard/admin/dashboardSkelaton";
import Link from "next/link";
import { db } from "../../../../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { toast, Toaster } from "react-hot-toast";

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Load assignments
  async function loadAssignments() {
    setLoading(true);
    setError("");
    try {
      const snap = await getDocs(collection(db, "assignments"));
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setAssignments(list);
    } catch (err) {
      console.error("Error loading assignments:", err);
      setError("Failed to load assignments.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this assignment?")) return;
    try {
      await deleteDoc(doc(db, "assignments", id));
      setAssignments((prev) => prev.filter((a) => a.id !== id));
      toast.success("Assignment deleted successfully");
    } catch (err) {
      console.error("Error deleting assignment:", err);
      toast.error("Failed to delete assignment");
    }
  }

  useEffect(() => {
    loadAssignments();
  }, []);

  const filteredAssignments = assignments.filter((a) =>
    a.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardSkeleton>
      <Toaster position="top-right" />
      <div className="p-6 space-y-6">
        {/* ===== Welcome Header ===== */}
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)]">
            Welcome Back, Admin!
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-1">
            Here's what's happening in your assignments today.
          </p>
        </div>

        {/* ===== KPI Cards ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-[var(--color-card)] rounded-lg shadow flex flex-col items-center">
            <FiBook className="text-3xl text-blue-500 mb-2" />
            <div className="text-2xl font-bold text-[var(--color-text-primary)]">
              {assignments.length}
            </div>
            <div className="text-[var(--color-text-secondary)] text-sm">
              Total Assignments
            </div>
          </div>
          {/* Add other KPI cards if needed */}
        </div>

        {/* ===== Table Section ===== */}
        <div className="bg-[var(--color-card)] rounded-lg shadow border border-[var(--color-border)] p-4">
          {/* Table Header + Search + Actions */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
            <div className="relative w-full max-w-md">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search assignments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-3 py-2 w-full rounded border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Link
                href="/dashboard/admin/assignments/add"
                className="flex items-center gap-1 px-4 py-2 bg-[var(--color-primary)] text-white rounded hover:opacity-90"
              >
                <FiPlus /> Add Assignment
              </Link>
              <button className="flex items-center gap-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded hover:opacity-90">
                <FiUpload /> Import CSV
              </button>
              <button className="flex items-center gap-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded hover:opacity-90">
                <FiDownload /> Export CSV
              </button>
              <button className="flex items-center gap-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded hover:opacity-90">
                <FiPrinter /> Print
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[var(--color-border)]">
              <thead className="bg-[var(--color-bg)]">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--color-text-secondary)]">
                    Title
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--color-text-secondary)]">
                    Class
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-[var(--color-text-secondary)]">
                    Due Date
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-medium text-[var(--color-text-secondary)]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {loading ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-4 text-center text-[var(--color-text-secondary)]"
                    >
                      Loading assignments...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-4 text-center text-red-500"
                    >
                      {error}
                    </td>
                  </tr>
                ) : filteredAssignments.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-4 text-center text-[var(--color-text-secondary)]"
                    >
                      No assignments found.
                    </td>
                  </tr>
                ) : (
                  filteredAssignments.map((assignment) => (
                    <tr
                      key={assignment.id}
                      className="hover:bg-[var(--color-bg-hover)] transition"
                    >
                      <td className="px-4 py-3 text-[var(--color-text-primary)]">
                        {assignment.title}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-secondary)]">
                        {assignment.className || "—"}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-secondary)]">
                        {assignment.dueDate
                          ? assignment.dueDate.toDate
                            ? assignment.dueDate.toDate().toLocaleDateString()
                            : new Date(
                                assignment.dueDate.seconds * 1000
                              ).toLocaleDateString()
                          : "—"}
                      </td>
                      <td className="px-4 py-3 text-center flex justify-center gap-2">
                        <Link
                          href={`/dashboard/admin/assignments/edit/${assignment.id}`}
                          className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition"
                          title="Edit"
                        >
                          <FiEdit />
                        </Link>
                        <button
                          onClick={() => handleDelete(assignment.id)}
                          className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===== Footer ===== */}
        <div className="text-center text-md text-[var(--color-text-secondary)] mt-10">
          Powered by eALIF Team
        </div>
      </div>
    </DashboardSkeleton>
  );
}
