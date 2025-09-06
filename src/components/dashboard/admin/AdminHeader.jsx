"use client";

import { useState, useEffect, useRef } from "react";
import { FiBell, FiMessageCircle, FiSun, FiMoon, FiMenu } from "react-icons/fi";
import { auth } from "../../../firebase";
import { onAuthStateChanged } from "firebase/auth";

export default function AdminHeader({ isDark, toggleDark, onToggleSidebar, sidebarCollapsed }) {
  const [user, setUser] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [msgOpen, setMsgOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef(null);
  const msgRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser({
          name: currentUser.displayName || "Admin User",
          email: currentUser.email,
          photoURL: currentUser.photoURL || "/default-avatar.png",
          role: "admin",
        });
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (msgRef.current && !msgRef.current.contains(e.target)) setMsgOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const DropdownContainer = ({ children }) => (
    <div className="absolute right-0 top-full mt-2 w-64 bg-[var(--color-card)] shadow-lg rounded-lg overflow-hidden z-50 border border-gray-200 dark:border-gray-700">
      {children}
    </div>
  );

  const dropdownItem = (text, idx) => (
    <li
      key={idx}
      className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]"
    >
      {text}
    </li>
  );

  return (
    <header className="fixed top-0 left-0 right-0 h-16 flex items-center justify-between px-4 shadow-md z-50 bg-[var(--color-card)] dark:bg-[var(--color-card)]">
      {/* Left: Hamburger + Logo */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <FiMenu className="w-6 h-6 text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]" />
        </button>
        <div className="flex items-center gap-2">
          <img src="/icon.png" alt="School Portal" className="w-8 h-8" />
          <span className="font-semibold text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
            School Portal
          </span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4 relative">
        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <FiBell className="w-6 h-6 text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          {notifOpen && (
            <DropdownContainer>
              <p className="p-2 border-b border-gray-200 dark:border-gray-700 font-semibold text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
                Notifications
              </p>
              <ul className="max-h-48 overflow-auto">
                {["New user registered", "Assignment submitted", "New message received"].map((n, i) =>
                  dropdownItem(n, i)
                )}
              </ul>
            </DropdownContainer>
          )}
        </div>

        {/* Messages */}
        <div ref={msgRef} className="relative">
          <button
            onClick={() => setMsgOpen(!msgOpen)}
            className="relative p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <FiMessageCircle className="w-6 h-6 text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full"></span>
          </button>
          {msgOpen && (
            <DropdownContainer>
              <p className="p-2 border-b border-gray-200 dark:border-gray-700 font-semibold text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
                Messages
              </p>
              <ul className="max-h-48 overflow-auto">
                {["Message from John", "Message from Mary", "Message from Alice"].map((m, i) =>
                  dropdownItem(m, i)
                )}
              </ul>
            </DropdownContainer>
          )}
        </div>

        {/* Dark/Light toggle */}
        <button
          onClick={toggleDark}
          className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          {isDark ? (
            <FiSun className="w-6 h-6 text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]" />
          ) : (
            <FiMoon className="w-6 h-6 text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]" />
          )}
        </button>

        {/* Profile */}
        <div ref={profileRef} className="relative flex items-center gap-2 cursor-pointer">
          <img
            src={user?.photoURL || "/default-avatar.png"}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover border border-gray-300 dark:border-gray-600"
            onClick={() => setProfileOpen(!profileOpen)}
          />
          {!sidebarCollapsed && (
            <div className="flex flex-col text-sm leading-tight">
              <span className="font-medium text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
                {user?.name}
              </span>
              <span className="text-[var(--color-text-secondary)] dark:text-[var(--color-text-secondary)]">
                {user?.email}
              </span>
            </div>
          )}

          {profileOpen && (
            <DropdownContainer>
              <ul>
                <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
                  Profile
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-[var(--color-text-primary)] dark:text-[var(--color-text-primary)]">
                  Settings
                </li>
                <li
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-red-500"
                  onClick={() => auth.signOut()}
                >
                  Logout
                </li>
              </ul>
            </DropdownContainer>
          )}
        </div>
      </div>
    </header>
  );
}
