"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import Link from "next/link";

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    const offset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
};

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-violet-500/30 dark:bg-violet-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-fuchsia-500/30 dark:bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20">
            <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            <span className="text-sm font-medium text-violet-700 dark:text-violet-300">
              AI-Powered Content Creation
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="bg-linear-to-r from-zinc-900 via-violet-700 to-fuchsia-700 dark:from-white dark:via-violet-200 dark:to-fuchsia-200 bg-clip-text text-transparent">
              Create Stunning Content
            </span>
            <br />
            <span className="text-zinc-800 dark:text-zinc-200">
              in Seconds with AI
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Transform your ideas into engaging content with our advanced AI platform.
            Generate text, images, and schedule posts effortlessly.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-linear-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white group"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("demo")}
              className="border-zinc-300 dark:border-zinc-700 hover:border-violet-500 dark:hover:border-violet-500 group"
            >
              <Zap className="mr-2 w-5 h-5 text-violet-600 dark:text-violet-400" />
              See Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">
                10K+
              </div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                Active Users
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">
                1M+
              </div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                Content Created
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">
                99%
              </div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                Satisfaction
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
