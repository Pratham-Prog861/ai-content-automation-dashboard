"use client";

import { Card } from "@/components/ui/card";
import { Zap, Image, Calendar, BarChart, Shield, Sparkles } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Sparkles,
      title: "AI Text Generation",
      description: "Create compelling content with advanced AI that understands context and tone.",
      bgColor: "bg-violet-100 dark:bg-violet-500/10",
      iconColor: "text-violet-600 dark:text-violet-400",
    },
    {
      icon: Image,
      title: "Image Creation",
      description: "Generate stunning visuals and graphics powered by cutting-edge AI models.",
      bgColor: "bg-fuchsia-100 dark:bg-fuchsia-500/10",
      iconColor: "text-fuchsia-600 dark:text-fuchsia-400",
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Automate your content calendar with intelligent posting times.",
      bgColor: "bg-purple-100 dark:bg-purple-500/10",
      iconColor: "text-purple-600 dark:text-purple-400",
    },
    {
      icon: BarChart,
      title: "Analytics Dashboard",
      description: "Track performance and optimize your content strategy with real-time insights.",
      bgColor: "bg-pink-100 dark:bg-pink-500/10",
      iconColor: "text-pink-600 dark:text-pink-400",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level encryption and data protection for your peace of mind.",
      bgColor: "bg-indigo-100 dark:bg-indigo-500/10",
      iconColor: "text-indigo-600 dark:text-indigo-400",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Generate content in seconds with our optimized AI infrastructure.",
      bgColor: "bg-violet-100 dark:bg-violet-500/10",
      iconColor: "text-violet-600 dark:text-violet-400",
    },
  ];

  return (
    <section id="features" className="py-20 px-6 bg-white dark:bg-zinc-950">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Everything You Need
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Powerful features designed to streamline your content creation workflow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-violet-500 dark:hover:border-violet-500 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/10 group cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
