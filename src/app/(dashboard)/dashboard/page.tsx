"use client";

import { useEffect, useState } from "react";
import { FadeIn, ScaleIn } from "@/components/motion/Animations";
import { Sparkles, FileText, Calendar, TrendingUp, Clock } from "lucide-react";

interface RecentActivity {
  id: string;
  type: "content" | "schedule";
  title: string;
  timestamp: string;
}

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalContent: 0,
    scheduledPosts: 0,
    generatedToday: 0,
  });
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch dashboard stats and recent activity
    const fetchStats = async () => {
      const token = localStorage.getItem("token");

      try {
        const [contentRes, scheduleRes] = await Promise.all([
          fetch("/api/content/list", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("/api/schedule/list", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const contentData = await contentRes.json();
        const scheduleData = await scheduleRes.json();

        const today = new Date().toDateString();
        const generatedToday =
          contentData.contents?.filter(
            (c: any) => new Date(c.createdAt).toDateString() === today
          ).length || 0;

        setStats({
          totalContent: contentData.contents?.length || 0,
          scheduledPosts: scheduleData.schedules?.length || 0,
          generatedToday,
        });

        // Combine and sort recent activity
        const activities: RecentActivity[] = [];
        
        // Add recent content
        if (contentData.contents) {
          contentData.contents.slice(0, 5).forEach((content: any) => {
            activities.push({
              id: content._id,
              type: "content",
              title: content.title || "Untitled Content",
              timestamp: content.createdAt,
            });
          });
        }

        // Add recent schedules
        if (scheduleData.schedules) {
          scheduleData.schedules.slice(0, 5).forEach((schedule: any) => {
            activities.push({
              id: schedule._id,
              type: "schedule",
              title: schedule.title || "Scheduled Post",
              timestamp: schedule.createdAt,
            });
          });
        }

        // Sort by timestamp and take top 5
        activities.sort((a, b) => 
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
        
        setRecentActivity(activities.slice(0, 5));
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      icon: FileText,
      label: "Total Content",
      value: stats.totalContent,
      color: "violet",
    },
    {
      icon: Calendar,
      label: "Scheduled Posts",
      value: stats.scheduledPosts,
      color: "fuchsia",
    },
    {
      icon: TrendingUp,
      label: "Generated Today",
      value: stats.generatedToday,
      color: "blue",
    },
  ];

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-linear-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-white/60">
              Welcome back! Here&apos;s your content overview.
            </p>
          </div>
          <Sparkles className="w-12 h-12 text-violet-500" />
        </div>
      </FadeIn>

      <div className="grid md:grid-cols-3 gap-6">
        {statCards.map((stat, i) => (
          <ScaleIn key={i} delay={i * 0.1}>
            <div className="group p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-violet-500/50 transition-all hover:scale-105">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-10 h-10 text-${stat.color}-400`} />
                <div className={`text-3xl font-bold text-${stat.color}-400`}>
                  {stat.value}
                </div>
              </div>
              <div className="text-white/60">{stat.label}</div>
            </div>
          </ScaleIn>
        ))}
      </div>

      <FadeIn delay={0.3}>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <a
              href="/generate"
              className="p-6 bg-linear-to-r from-violet-600/20 to-fuchsia-600/20 border border-violet-500/30 rounded-xl hover:from-violet-600/30 hover:to-fuchsia-600/30 transition-all group"
            >
              <Sparkles className="w-8 h-8 text-violet-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Generate Content</h3>
              <p className="text-white/60 text-sm">
                Create new AI-powered content
              </p>
            </a>
            <a
              href="/schedule"
              className="p-6 bg-linear-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-xl hover:from-blue-600/30 hover:to-cyan-600/30 transition-all group"
            >
              <Calendar className="w-8 h-8 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Schedule Post</h3>
              <p className="text-white/60 text-sm">
                Plan your content calendar
              </p>
            </a>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.4}>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {loading ? (
              // Loading skeleton
              [1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg"
                >
                  <div className="w-2 h-2 bg-violet-500 rounded-full animate-pulse" />
                  <div className="flex-1">
                    <div className="h-4 bg-white/10 rounded w-3/4 mb-2 animate-pulse" />
                    <div className="h-3 bg-white/5 rounded w-1/2 animate-pulse" />
                  </div>
                </div>
              ))
            ) : recentActivity.length > 0 ? (
              // Actual activity items
              recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors group"
                >
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === "content" ? "bg-violet-500" : "bg-blue-500"
                  }`} />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      {activity.type === "content" ? (
                        <FileText className="w-4 h-4 text-violet-400" />
                      ) : (
                        <Calendar className="w-4 h-4 text-blue-400" />
                      )}
                      <span className="text-white font-medium group-hover:text-violet-400 transition-colors">
                        {activity.title}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-white/40 mt-1">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(activity.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="text-xs text-white/40">
                    {activity.type === "content" ? "Content" : "Scheduled"}
                  </div>
                </div>
              ))
            ) : (
              // Empty state
              <div className="text-center py-8 text-white/40">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No recent activity yet</p>
                <p className="text-sm mt-1">Start by generating or scheduling content!</p>
              </div>
            )}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
