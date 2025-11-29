"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "@/components/motion/Animations";
import {
  Calendar,
  Plus,
  Loader2,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface Schedule {
  _id: string;
  title: string;
  publishDate: string;
  status: "pending" | "published" | "failed";
  generatedContentId: any;
}

export default function SchedulePage() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [contents, setContents] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    title: "",
    contentId: "",
    publishDate: "",
  });

  useEffect(() => {
    fetchSchedules();
    fetchContents();
  }, []);

  const fetchSchedules = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("/api/schedule/list", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setSchedules(data.schedules || []);
    } catch (error) {
      console.error("Failed to fetch schedules:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchContents = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("/api/content/list", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setContents(data.contents || []);
    } catch (error) {
      console.error("Failed to fetch contents:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await fetch("/api/schedule/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: formData.title,
          generatedContentId: formData.contentId,
          publishDate: formData.publishDate,
        }),
      });

      setShowModal(false);
      setFormData({ title: "", contentId: "", publishDate: "" });
      fetchSchedules();
    } catch (error) {
      console.error("Failed to create schedule:", error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "published":
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case "failed":
        return <XCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-400" />;
    }
  };

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-linear-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Schedule
            </h1>
            <p className="text-white/60">
              Plan and automate your content publishing
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-3 bg-linear-to-r from-violet-600 to-fuchsia-600 rounded-lg font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all transform hover:scale-105 flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>New Schedule</span>
          </button>
        </div>
      </FadeIn>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-12 h-12 animate-spin text-violet-500" />
        </div>
      ) : schedules.length === 0 ? (
        <FadeIn delay={0.2}>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-12 text-center">
            <Calendar className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No schedules yet</h3>
            <p className="text-white/60 mb-6">
              Create your first scheduled post
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="inline-block px-6 py-3 bg-linear-to-r from-violet-600 to-fuchsia-600 rounded-lg font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all"
            >
              Create Schedule
            </button>
          </div>
        </FadeIn>
      ) : (
        <div className="space-y-4">
          {schedules.map((schedule, i) => (
            <FadeIn key={schedule._id} delay={i * 0.05}>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-violet-500/50 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      {getStatusIcon(schedule.status)}
                      <h3 className="text-xl font-bold">{schedule.title}</h3>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-white/60">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {new Date(schedule.publishDate).toLocaleString()}
                        </span>
                      </div>
                      <span className="px-3 py-1 bg-white/5 rounded-full text-xs uppercase">
                        {schedule.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <FadeIn className="w-full max-w-md">
            <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-6">Create Schedule</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-violet-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Content
                  </label>
                  <select
                    value={formData.contentId}
                    onChange={(e) =>
                      setFormData({ ...formData, contentId: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-violet-500 transition-colors"
                    required
                  >
                    <option value="">Select content</option>
                    {contents.map((content) => (
                      <option key={content._id} value={content._id}>
                        {content.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Publish Date
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.publishDate}
                    onChange={(e) =>
                      setFormData({ ...formData, publishDate: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-violet-500 transition-colors"
                    required
                  />
                </div>

                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-linear-to-r from-violet-600 to-fuchsia-600 rounded-lg font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </FadeIn>
        </div>
      )}
    </div>
  );
}
