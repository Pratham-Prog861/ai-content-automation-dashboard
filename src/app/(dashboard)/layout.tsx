"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Sparkles,
  FileText,
  Calendar,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      const cachedUser = localStorage.getItem("user");

      if (!token) {
        window.location.href = "/login";
        return;
      }

      // Try to use cached user data first
      if (cachedUser) {
        try {
          const parsed = JSON.parse(cachedUser);
          setUser(parsed);
          setLoading(false); // Stop loading immediately when cache is available
        } catch (error) {
          console.error("Failed to parse cached user:", error);
          setLoading(false);
        }
      } else {
        // No cache, need to wait for API
        setLoading(true);
      }

      try {
        // Fetch fresh user data from database in background
        const response = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include", // Include cookies
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          console.error("API response not OK:", response.status);
          // If we have cached user, use it; otherwise redirect
          if (!cachedUser) {
            throw new Error("Failed to fetch user");
          }
        } else {
          const data = await response.json();
          setUser(data.user);
          // Update cache
          localStorage.setItem("user", JSON.stringify(data.user));
        }
      } catch (error) {
        console.error("Failed to fetch user from API:", error);
        // If we don't have cached user, redirect to login
        if (!cachedUser) {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }
      } finally {
        // Ensure loading is always set to false
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    // Clear cookie by calling logout API
    fetch("/api/auth/logout", { 
      method: "POST",
      credentials: "include" 
    }).finally(() => {
      window.location.href = "/";
    });
  };

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Sparkles, label: "Generate", href: "/generate" },
    { icon: FileText, label: "Content", href: "/content" },
    { icon: Calendar, label: "Schedule", href: "/schedule" },
    { icon: Settings, label: "Admin", href: "/admin" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-zinc-900 border-r border-white/10 transition-all duration-300 z-50 ${
          sidebarOpen ? "w-64" : "w-20"
        }`}
      >
        <div className="p-6">
          <div className={`flex items-center mb-8 ${sidebarOpen ? "justify-between" : "justify-center"}`}>
            {sidebarOpen && (
              <div className="flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-violet-500" />
                <span className="font-bold text-lg">AI Content</span>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              {sidebarOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center ${sidebarOpen ? "space-x-3 px-4" : "justify-center px-2"} py-3 rounded-lg transition-all ${
                    isActive
                      ? "bg-violet-600 text-white"
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  }`}
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  {sidebarOpen && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10">
          {sidebarOpen && user && (
            <div className="mb-4">
              <div className="text-sm font-medium">{user.name}</div>
              <div className="text-xs text-white/40">{user.email}</div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className={`flex items-center ${sidebarOpen ? "space-x-3 px-4" : "justify-center px-2"} py-3 w-full text-white/60 hover:bg-white/5 hover:text-white rounded-lg transition-all`}
            title={!sidebarOpen ? "Logout" : undefined}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={`transition-all duration-300 ${
          sidebarOpen ? "ml-64" : "ml-20"
        }`}
      >
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
