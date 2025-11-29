"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "@/components/motion/Animations";
import {
  FileText,
  Image as ImageIcon,
  Trash2,
  Edit,
  Loader2,
} from "lucide-react";

interface Content {
  _id: string;
  type: "text" | "image";
  title: string;
  content?: string;
  imageURL?: string;
  createdAt: string;
}

export default function ContentPage() {
  const [contents, setContents] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "text" | "image">("all");

  useEffect(() => {
    fetchContents();
  }, [filter]);

  const fetchContents = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      const url =
        filter === "all"
          ? "/api/content/list"
          : `/api/content/list?type=${filter}`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setContents(data.contents || []);
    } catch (error) {
      console.error("Failed to fetch contents:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this content?")) return;

    const token = localStorage.getItem("token");

    try {
      await fetch(`/api/content/delete?id=${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      setContents(contents.filter((c) => c._id !== id));
    } catch (error) {
      console.error("Failed to delete content:", error);
    }
  };

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-linear-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Content Library
            </h1>
            <p className="text-white/60">
              Manage all your AI-generated content
            </p>
          </div>
          <FileText className="w-12 h-12 text-violet-500" />
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="flex space-x-4">
          {["all", "text", "image"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type as any)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === type
                  ? "bg-violet-600 text-white"
                  : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </FadeIn>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-12 h-12 animate-spin text-violet-500" />
        </div>
      ) : contents.length === 0 ? (
        <FadeIn delay={0.2}>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-12 text-center">
            <FileText className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No content yet</h3>
            <p className="text-white/60 mb-6">
              Start generating content to see it here
            </p>
            <a
              href="/generate"
              className="inline-block px-6 py-3 bg-linear-to-r from-violet-600 to-fuchsia-600 rounded-lg font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all"
            >
              Generate Content
            </a>
          </div>
        </FadeIn>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contents.map((content, i) => (
            <FadeIn key={content._id} delay={i * 0.05}>
              <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-violet-500/50 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    {content.type === "text" ? (
                      <FileText className="w-5 h-5 text-violet-400" />
                    ) : (
                      <ImageIcon className="w-5 h-5 text-fuchsia-400" />
                    )}
                    <span className="text-xs text-white/40 uppercase">
                      {content.type}
                    </span>
                  </div>
                  <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(content._id)}
                      className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-bold mb-2 line-clamp-2">
                  {content.title}
                </h3>

                {content.type === "text" ? (
                  <p className="text-white/60 text-sm line-clamp-3">
                    {content.content}
                  </p>
                ) : (
                  <div className="aspect-video bg-white/5 rounded-lg overflow-hidden">
                    <img
                      src={content.imageURL}
                      alt={content.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="mt-4 text-xs text-white/40">
                  {new Date(content.createdAt).toLocaleDateString()}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      )}
    </div>
  );
}
