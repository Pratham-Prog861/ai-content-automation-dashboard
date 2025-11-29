"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Pencil, Share2, TrendingUp } from "lucide-react";
import { useState } from "react";

export function DetailedFeatures() {
  const [activeFeature, setActiveFeature] = useState(0);

  const detailedFeatures = [
    {
      icon: FileText,
      title: "Content Library",
      description: "Organize and manage all your AI-generated content in one place",
      details: [
        "Unlimited content storage",
        "Advanced search and filtering",
        "Version history tracking",
        "Bulk operations support",
      ],
      image: "📚",
    },
    {
      icon: Pencil,
      title: "Advanced Editor",
      description: "Fine-tune your content with our powerful editing tools",
      details: [
        "Rich text formatting",
        "AI-powered suggestions",
        "Collaboration features",
        "Export to multiple formats",
      ],
      image: "✍️",
    },
    {
      icon: Share2,
      title: "Multi-Platform Publishing",
      description: "Share your content across all major platforms seamlessly",
      details: [
        "Direct social media posting",
        "API integrations",
        "Scheduled publishing",
        "Performance tracking",
      ],
      image: "🚀",
    },
    {
      icon: TrendingUp,
      title: "Growth Analytics",
      description: "Understand what works and optimize your content strategy",
      details: [
        "Real-time performance metrics",
        "Audience insights",
        "Competitor analysis",
        "AI-powered recommendations",
      ],
      image: "📊",
    },
  ];

  return (
    <section className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-violet-100 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/20">
            Detailed Overview
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Powerful Features, Simple Interface
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Explore the tools that make content creation effortless
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Feature Cards */}
          <div className="space-y-4">
            {detailedFeatures.map((feature, index) => (
              <Card
                key={index}
                onClick={() => setActiveFeature(index)}
                className={`p-6 cursor-pointer transition-all duration-300 ${
                  activeFeature === index
                    ? "bg-linear-to-r from-violet-50 to-fuchsia-50 dark:from-violet-500/10 dark:to-fuchsia-500/10 border-violet-500 shadow-lg"
                    : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-violet-300 dark:hover:border-violet-700"
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    activeFeature === index
                      ? "bg-violet-600 dark:bg-violet-500"
                      : "bg-zinc-100 dark:bg-zinc-800"
                  }`}>
                    <feature.icon className={`w-6 h-6 ${
                      activeFeature === index
                        ? "text-white"
                        : "text-zinc-600 dark:text-zinc-400"
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Feature Details */}
          <Card className="p-8 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
            <div className="space-y-6">
              {/* Feature Preview */}
              <div className="relative h-48 rounded-lg bg-linear-to-br from-violet-100 to-fuchsia-100 dark:from-violet-500/20 dark:to-fuchsia-500/20 flex items-center justify-center">
                <span className="text-8xl">{detailedFeatures[activeFeature].image}</span>
              </div>

              {/* Feature Details */}
              <div>
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
                  {detailedFeatures[activeFeature].title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                  {detailedFeatures[activeFeature].description}
                </p>

                <ul className="space-y-3">
                  {detailedFeatures[activeFeature].details.map((detail, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-500/10 flex items-center justify-center mt-0.5 shrink-0">
                        <svg
                          className="w-3 h-3 text-violet-600 dark:text-violet-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <span className="text-zinc-700 dark:text-zinc-300">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
