"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "@/components/motion/Animations";
import { Shield, Users, FileText, Calendar, TrendingUp } from "lucide-react";

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const stats = [
    { icon: Users, label: "Total Users", value: "1,234", color: "violet" },
    {
      icon: FileText,
      label: "Total Content",
      value: "5,678",
      color: "fuchsia",
    },
    { icon: Calendar, label: "Scheduled Posts", value: "234", color: "blue" },
    { icon: TrendingUp, label: "Growth Rate", value: "+23%", color: "green" },
  ];

  if (user?.role !== "admin") {
    return (
      <div className="space-y-8">
        <FadeIn>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-12 text-center">
            <Shield className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Access Denied</h3>
            <p className="text-white/60">
              You don&apos;t have permission to access this page.
            </p>
          </div>
        </FadeIn>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-linear-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-white/60">
              Manage your platform and monitor analytics
            </p>
          </div>
          <Shield className="w-12 h-12 text-violet-500" />
        </div>
      </FadeIn>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-violet-500/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-10 h-10 text-${stat.color}-400`} />
                <div className={`text-2xl font-bold text-${stat.color}-400`}>
                  {stat.value}
                </div>
              </div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.4}>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6">System Overview</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <span className="text-white/60">API Status</span>
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                Operational
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <span className="text-white/60">Database</span>
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <span className="text-white/60">AI Services</span>
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                Active
              </span>
            </div>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.5}>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <div className="w-2 h-2 bg-violet-500 rounded-full" />
                <div className="flex-1">
                  <div className="font-medium">User activity #{i}</div>
                  <div className="text-sm text-white/40">2 minutes ago</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
