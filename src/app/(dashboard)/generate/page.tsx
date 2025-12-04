"use client";

import { useState } from "react";
import { FadeIn, ScaleIn } from "@/components/motion/Animations";
import { AITypingEffect, LoadingDots } from "@/components/ai/AIEffects";
import {
  Sparkles,
  Image as ImageIcon,
  Loader2,
  Copy,
  Check,
  Download,
} from "lucide-react";

export default function GeneratePage() {
  const [activeTab, setActiveTab] = useState<"text" | "image">("text");
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setResult("");

    try {
      const token = localStorage.getItem("token");
      const endpoint =
        activeTab === "text" ? "/api/generate/text" : "/api/generate/image";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      if (activeTab === "text") {
        setResult(data.text);
      } else {
        setResult(data.imageURL);
      }
    } catch (error) {
      console.error("Generation error:", error);
      setResult("Failed to generate content. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    if (activeTab !== "image" || !result) return;

    try {
      const response = await fetch(result);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `generated-image-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download image');
    }
  };

  const handleSave = async () => {
    const token = localStorage.getItem("token");

    try {
      await fetch("/api/content/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          type: activeTab,
          title: prompt.substring(0, 50),
          content: activeTab === "text" ? result : undefined,
          imageURL: activeTab === "image" ? result : undefined,
        }),
      });

      alert("Content saved successfully!");
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to save content");
    }
  };

  return (
    <div className="space-y-8">
      <FadeIn>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-linear-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Generate Content
            </h1>
            <p className="text-white/60">
              Create amazing content with AI in seconds
            </p>
          </div>
          <Sparkles className="w-12 h-12 text-violet-500" />
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="flex space-x-4 border-b border-white/10">
          <button
            onClick={() => setActiveTab("text")}
            className={`px-6 py-3 font-medium transition-all ${
              activeTab === "text"
                ? "text-violet-400 border-b-2 border-violet-400"
                : "text-white/60 hover:text-white"
            }`}
          >
            <Sparkles className="inline-block w-5 h-5 mr-2" />
            Text Generation
          </button>
          <button
            onClick={() => setActiveTab("image")}
            className={`px-6 py-3 font-medium transition-all ${
              activeTab === "image"
                ? "text-violet-400 border-b-2 border-violet-400"
                : "text-white/60 hover:text-white"
            }`}
          >
            <ImageIcon className="inline-block w-5 h-5 mr-2" />
            Image Generation
          </button>
        </div>
      </FadeIn>

      <ScaleIn delay={0.2}>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Enter your prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full h-32 px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-violet-500 transition-colors resize-none"
                placeholder={
                  activeTab === "text"
                    ? "Write a blog post about AI automation..."
                    : "A futuristic city with flying cars..."
                }
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full py-3 bg-linear-to-r from-violet-600 to-fuchsia-600 rounded-lg font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>
                    Generate {activeTab === "text" ? "Text" : "Image"}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </ScaleIn>

      {(loading || result) && (
        <FadeIn>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Result</h3>
              {result && !loading && (
                <div className="flex space-x-2">
                  {activeTab === "text" && (
                    <button
                      onClick={handleCopy}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors flex items-center space-x-2"
                    >
                      {copied ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                      <span>{copied ? "Copied!" : "Copy"}</span>
                    </button>
                  )}
                  {activeTab === "image" && (
                    <button
                      onClick={handleDownload}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors flex items-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </button>
                  )}
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-violet-600 hover:bg-violet-500 rounded-lg transition-colors"
                  >
                    Save
                  </button>
                </div>
              )}
            </div>

            {loading && (
              <div className="flex items-center space-x-3 text-white/60">
                <LoadingDots />
                <span>AI is generating your content...</span>
              </div>
            )}

            {result && !loading && (
              <div className="mt-4">
                {activeTab === "text" ? (
                  <div className="p-4 bg-white/5 rounded-lg border border-violet-500/30">
                    <p className="text-white/80 leading-relaxed whitespace-pre-wrap">
                      {result}
                    </p>
                  </div>
                ) : (
                  <div className="flex justify-center">
                    <img
                      src={result}
                      alt="Generated"
                      className="max-w-full rounded-lg border border-violet-500/30"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </FadeIn>
      )}
    </div>
  );
}
