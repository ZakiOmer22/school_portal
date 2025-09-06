// src/app/dashboard/admin/page.jsx
"use client";

import { useEffect, useState } from "react";
import {
  FiUsers,
  FiBook,
  FiClipboard,
  FiBarChart2,
  FiDollarSign,
  FiCheckCircle,
  FiCalendar,
  FiMail,
  FiFileText,
  FiTool,
} from "react-icons/fi";
import DashboardSkeleton from "../../../components/dashboard/admin/dashboardSkelaton";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

import { db } from "../../../firebase";
import { collection, getDocs } from "firebase/firestore";
import StartOnboardingButton from "../../../components/onboarding/StartOnboardingButton";
import { OnboardingProvider } from "../../../components/onboarding/OnboardingProvider";
import Tour from "../../../components/onboarding/Tour";

// define steps (pick selectors or data-onboard names)
const STEPS = [
  {
    selector: "header .logo, [data-onboard='header-logo']",
    title: "Top Bar",
    content: "This header holds notifications, profile and quick actions.",
    placement: "right",
  },
  {
    selector: "[data-onboard='sidebar']",
    title: "Sidebar",
    content: "Use the sidebar to navigate between modules.",
    placement: "right",
  },
  {
    selector: "[data-onboard='kpis']",
    title: "KPI cards",
    content: "Quick snapshot of the most important metrics.",
    placement: "bottom",
  },
  {
    selector: "[data-onboard='charts']",
    title: "Charts",
    content: "Analytics and revenue charts are shown here.",
    placement: "bottom",
  },
  {
    selector: "[data-onboard='quick-links']",
    title: "Quick Links",
    content: "Jump quickly to common pages.",
    placement: "left",
  },
];

/* ---------- chart sample fallback data ---------- */
const fallbackUserStats = [
  { month: "Jan", Students: 120, Teachers: 20, Parents: 60 },
  { month: "Feb", Students: 150, Teachers: 18, Parents: 70 },
  { month: "Mar", Students: 170, Teachers: 22, Parents: 75 },
  { month: "Apr", Students: 160, Teachers: 25, Parents: 80 },
  { month: "May", Students: 180, Teachers: 28, Parents: 90 },
  { month: "Jun", Students: 200, Teachers: 30, Parents: 95 },
];

const fallbackRevenueStats = [
  { month: "Jan", Revenue: 5000 },
  { month: "Feb", Revenue: 7000 },
  { month: "Mar", Revenue: 6500 },
  { month: "Apr", Revenue: 8000 },
  { month: "May", Revenue: 9000 },
  { month: "Jun", Revenue: 10000 },
];

export default function AdminDashboardPage() {
  // theme detection for charts
  const [isDark, setIsDark] = useState(false);

  // Firestore-driven states (null means "couldn't read / permission denied")
  const [counts, setCounts] = useState({
    students: null,
    teachers: null,
    parents: null,
    classes: null,
    revenue: null,
  });

  const [assignments, setAssignments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [docs, setDocs] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [loadError, setLoadError] = useState("");

  // Detect theme client-side (avoid SSR)
  useEffect(() => {
    try {
      setIsDark(document.documentElement.classList.contains("dark"));
      const onStorage = (e) => {
        if (e.key === "theme:dark") setIsDark(e.newValue === "true");
      };
      window.addEventListener("storage", onStorage);
      return () => window.removeEventListener("storage", onStorage);
    } catch {
      // ignore on SSR
    }
  }, []);

  // safe collection read returns { ok: true, docs } or { ok: false, error }
  async function safeGetDocs(colName) {
    try {
      const snap = await getDocs(collection(db, colName));
      return { ok: true, docs: snap };
    } catch (err) {
      console.warn(`Permission or error reading ${colName}:`, err);
      return { ok: false, error: err };
    }
  }

  // convert Firestore snapshot to sorted array (latest createdAt first when available)
  function snapshotToSortedArray(snap) {
    const arr = [];
    if (!snap) return arr;
    snap.forEach((d) => {
      const data = d.data();
      arr.push({ id: d.id, ...data });
    });
    arr.sort((a, b) => {
      const ta = a.createdAt ? a.createdAt.seconds ?? a.createdAt : 0;
      const tb = b.createdAt ? b.createdAt.seconds ?? b.createdAt : 0;
      return tb - ta;
    });
    return arr.slice(0, 6);
  }

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoadingData(true);
      setLoadError("");

      try {
        // read collections in parallel (safe)
        const [
          studentsRes,
          teachersRes,
          parentsRes,
          classesRes,
          paymentsRes,
          assignmentsRes,
          messagesRes,
          docsRes,
          activitiesRes,
        ] = await Promise.all([
          safeGetDocs("students"),
          safeGetDocs("teachers"),
          safeGetDocs("parents"),
          safeGetDocs("classes"),
          safeGetDocs("payments"),
          safeGetDocs("assignments"),
          safeGetDocs("messages"),
          safeGetDocs("documents"),
          safeGetDocs("activities"),
        ]);

        if (!mounted) return;

        // counts: if permission denied (ok === false) set null so UI shows "—"
        setCounts((prev) => ({
          students: studentsRes.ok ? studentsRes.docs.size : null,
          teachers: teachersRes.ok ? teachersRes.docs.size : null,
          parents: parentsRes.ok ? parentsRes.docs.size : null,
          classes: classesRes.ok ? classesRes.docs.size : null,
          // revenue: sum payments.amount if payments collection readable
          revenue: paymentsRes.ok
            ? (() => {
                let sum = 0;
                paymentsRes.docs.forEach((d) => {
                  const amt = parseFloat(d.data()?.amount || 0);
                  if (!isNaN(amt)) sum += amt;
                });
                return sum;
              })()
            : null,
        }));

        // lists: assignments/messages/docs/activities — convert/sort safely
        setAssignments(
          assignmentsRes.ok ? snapshotToSortedArray(assignmentsRes.docs) : []
        );
        setMessages(
          messagesRes.ok ? snapshotToSortedArray(messagesRes.docs) : []
        );
        setDocs(docsRes.ok ? snapshotToSortedArray(docsRes.docs) : []);
        setActivities(
          activitiesRes.ok ? snapshotToSortedArray(activitiesRes.docs) : []
        );
      } catch (err) {
        console.error("Unexpected error loading dashboard data:", err);
        if (mounted) setLoadError("Failed to load dashboard data.");
      } finally {
        if (mounted) setLoadingData(false);
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const cards = [
    {
      title: "Students",
      description: "Total registered students",
      icon: <FiUsers className="text-3xl text-[var(--color-primary)]" />,
      value: counts.students,
    },
    {
      title: "Classes",
      description: "Active classes & sections",
      icon: <FiBook className="text-3xl text-[var(--color-primary)]" />,
      value: counts.classes,
    },
    {
      title: "Teachers",
      description: "Active teaching staff",
      icon: <FiBarChart2 className="text-3xl text-[var(--color-primary)]" />,
      value: counts.teachers,
    },
    {
      title: "Revenue",
      description: "Total revenue (sum)",
      icon: <FiDollarSign className="text-3xl text-[var(--color-primary)]" />,
      value:
        counts.revenue == null
          ? null
          : typeof counts.revenue === "number"
          ? `$${counts.revenue.toLocaleString()}`
          : counts.revenue,
    },
  ];

  // Keep fallback chart data (can be replaced with real series)
  const userStats = fallbackUserStats;
  const revenueStats = fallbackRevenueStats;

  return (
    <OnboardingProvider steps={STEPS} autoStart={true}>
      <DashboardSkeleton>
      <StartOnboardingButton className="mb-4" />
        <div className="flex flex-col w-full">
          {/* Page header */}
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-2 text-[var(--color-text-primary)]">
              Admin Dashboard
            </h1>
            <p className="text-[var(--color-text-secondary)] mb-6">
              Quick overview — live data from Firestore (students, teachers,
              classes, revenue).
            </p>

            {/* small status */}
            {loadingData ? (
              <p className="text-sm text-[var(--color-text-secondary)]">
                Loading dashboard data...
              </p>
            ) : loadError ? (
              <p className="text-sm text-red-500">{loadError}</p>
            ) : (
              <p className="text-sm text-[var(--color-text-secondary)]">
                Data loaded
                {counts.students === null ||
                counts.teachers === null ||
                counts.classes === null
                  ? " — some collections restricted by rules"
                  : ""}
                .
              </p>
            )}
          </div>

          {/* KPI Cards: responsive fix - 1 / 2 / 4 */}
          <div className="px-6 pb-6" data-onboard="kpis">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {cards.map((c, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-[var(--color-card)] shadow-md hover:shadow-lg transition rounded-lg flex items-center gap-4 border border-[var(--color-border)]"
                >
                  <div className="p-3 bg-[var(--color-bg)] rounded-lg">
                    {c.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-[var(--color-text-secondary)] truncate">
                      {c.title}
                    </div>
                    <div className="text-xl font-semibold text-[var(--color-text-primary)] truncate">
                      {c.value === null ? "—" : c.value}
                    </div>
                    <div className="text-xs text-[var(--color-text-secondary)] truncate">
                      {c.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Charts */}
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 pb-6"
            data-onboard="charts"
          >
            <div className="p-6 bg-[var(--color-card)] shadow-md rounded-lg">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
                User Analytics
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userStats}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={isDark ? "#333" : "#e5e7eb"}
                  />
                  <XAxis dataKey="month" stroke={isDark ? "#E0E0E0" : "#555"} />
                  <YAxis stroke={isDark ? "#E0E0E0" : "#555"} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="Students"
                    stroke="#009CA6"
                    activeDot={{ r: 6 }}
                  />
                  <Line type="monotone" dataKey="Teachers" stroke="#007B82" />
                  <Line type="monotone" dataKey="Parents" stroke="#00C6C0" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="p-6 bg-[var(--color-card)] shadow-md rounded-lg">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
                Revenue Analytics
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueStats}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={isDark ? "#333" : "#e5e7eb"}
                  />
                  <XAxis dataKey="month" stroke={isDark ? "#E0E0E0" : "#555"} />
                  <YAxis stroke={isDark ? "#E0E0E0" : "#555"} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Revenue" fill="#009CA6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Multi-section area */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 px-6 pb-12">
            {/* Recent Activities */}
            <div className="xl:col-span-1 p-6 bg-[var(--color-card)] shadow-md rounded-lg">
              <h4 className="text-lg font-semibold mb-4 text-[var(--color-text-primary)] flex items-center gap-2">
                <FiCheckCircle /> Recent Activities
              </h4>

              {loadingData ? (
                <div className="text-[var(--color-text-secondary)]">
                  Loading...
                </div>
              ) : loadError ? (
                <div className="text-red-500">{loadError}</div>
              ) : activities.length === 0 ? (
                <div className="text-[var(--color-text-secondary)]">
                  No activities
                </div>
              ) : (
                <ul className="space-y-3">
                  {activities.map((a) => (
                    <li
                      key={a.id}
                      className="flex items-center justify-between p-3 bg-[var(--color-bg)] rounded"
                    >
                      <div>
                        <div className="font-medium text-[var(--color-text-primary)]">
                          {a.user || a.actor || "Unknown"}
                        </div>
                        <div className="text-sm text-[var(--color-text-secondary)]">
                          {a.action || a.message || ""}
                        </div>
                      </div>
                      <div className="text-xs text-[var(--color-text-secondary)]">
                        {a.time ||
                          (a.createdAt
                            ? new Date(
                                (a.createdAt.seconds ?? a.createdAt) * 1000
                              ).toLocaleDateString()
                            : "")}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Middle: Upcoming Assignments + Quick Links */}
            <div className="xl:col-span-1 space-y-6">
              <div className="p-6 bg-[var(--color-card)] shadow-md rounded-lg">
                <h4 className="text-lg font-semibold mb-4 text-[var(--color-text-primary)] flex items-center gap-2">
                  <FiCalendar /> Upcoming Assignments
                </h4>
                {loadingData ? (
                  <div className="text-[var(--color-text-secondary)]">
                    Loading...
                  </div>
                ) : assignments.length === 0 ? (
                  <div className="text-[var(--color-text-secondary)]">
                    No upcoming assignments
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {assignments.map((as) => (
                      <li
                        key={as.id}
                        className="flex items-center justify-between p-3 bg-[var(--color-bg)] rounded"
                      >
                        <div className="text-[var(--color-text-primary)]">
                          {as.title || as.name || "Assignment"}
                        </div>
                        <div className="text-sm text-[var(--color-text-secondary)]">
                          {as.dueDate
                            ? as.dueDate.seconds
                              ? new Date(
                                  as.dueDate.seconds * 1000
                                ).toLocaleDateString()
                              : as.dueDate
                            : as.dueDateString || "No date"}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div
                className="p-6 bg-[var(--color-card)] shadow-md rounded-lg"
                data-onboard="quick-links"
              >
                <h4 className="text-lg font-semibold mb-3 text-[var(--color-text-primary)] flex items-center gap-2">
                  <FiTool /> Quick Links
                </h4>

                {/* Quick links use a card background + border so they remain visible in both themes */}
                <div className="grid grid-cols-2 gap-3">
                  <a
                    className="p-3 bg-[var(--color-card)] border border-[var(--color-border)] rounded hover:shadow-sm text-center text-[var(--color-text-primary)]"
                    href="/dashboard/admin/users"
                  >
                    Users
                  </a>
                  <a
                    className="p-3 bg-[var(--color-card)] border border-[var(--color-border)] rounded hover:shadow-sm text-center text-[var(--color-text-primary)]"
                    href="/dashboard/admin/classes"
                  >
                    Classes
                  </a>
                  <a
                    className="p-3 bg-[var(--color-card)] border border-[var(--color-border)] rounded hover:shadow-sm text-center text-[var(--color-text-primary)]"
                    href="/dashboard/admin/assignments"
                  >
                    Assignments
                  </a>
                  <a
                    className="p-3 bg-[var(--color-card)] border border-[var(--color-border)] rounded hover:shadow-sm text-center text-[var(--color-text-primary)]"
                    href="/dashboard/admin/reports"
                  >
                    Reports
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Messages + Documents */}
            <div className="xl:col-span-1 space-y-6">
              <div className="p-6 bg-[var(--color-card)] shadow-md rounded-lg">
                <h4 className="text-lg font-semibold mb-4 text-[var(--color-text-primary)] flex items-center gap-2">
                  <FiMail /> Recent Messages
                </h4>
                {loadingData ? (
                  <div className="text-[var(--color-text-secondary)]">
                    Loading...
                  </div>
                ) : messages.length === 0 ? (
                  <div className="text-[var(--color-text-secondary)]">
                    No recent messages
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {messages.map((m) => (
                      <li
                        key={m.id}
                        className="p-3 bg-[var(--color-bg)] rounded flex items-start gap-3"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-[var(--color-text-primary)]">
                            {m.from || m.sender || "Unknown"}
                          </div>
                          <div className="text-sm text-[var(--color-text-secondary)]">
                            {m.text || m.snippet || ""}
                          </div>
                        </div>
                        <div className="text-xs text-[var(--color-text-secondary)]">
                          {m.time ||
                            (m.createdAt
                              ? new Date(
                                  (m.createdAt.seconds ?? m.createdAt) * 1000
                                ).toLocaleDateString()
                              : "")}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="p-6 bg-[var(--color-card)] shadow-md rounded-lg">
                <h4 className="text-lg font-semibold mb-4 text-[var(--color-text-primary)] flex items-center gap-2">
                  <FiFileText /> Latest Documents
                </h4>
                {loadingData ? (
                  <div className="text-[var(--color-text-secondary)]">
                    Loading...
                  </div>
                ) : docs.length === 0 ? (
                  <div className="text-[var(--color-text-secondary)]">
                    No documents
                  </div>
                ) : (
                  <ul className="space-y-2">
                    {docs.map((d) => (
                      <li
                        key={d.id}
                        className="flex items-center justify-between p-3 bg-[var(--color-bg)] rounded"
                      >
                        <div>
                          <div className="text-[var(--color-text-primary)]">
                            {d.name || d.title || "Document"}
                          </div>
                          <div className="text-xs text-[var(--color-text-secondary)]">
                            Uploaded by {d.uploadedBy || d.author || "Unknown"}
                          </div>
                        </div>
                        <div className="text-xs text-[var(--color-text-secondary)]">
                          {d.date ||
                            (d.createdAt
                              ? new Date(
                                  (d.createdAt.seconds ?? d.createdAt) * 1000
                                ).toLocaleDateString()
                              : "")}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-auto p-4 text-center text-[var(--color-text-secondary)]">
            Powered by eALIF Team
          </footer>
        </div>

        {/* Onboarding tour portal (client-only) */}
        <Tour />
      </DashboardSkeleton>
    </OnboardingProvider>
  );
}
