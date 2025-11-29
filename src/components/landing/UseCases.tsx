"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, ShoppingBag, Users, Megaphone } from "lucide-react";

export function UseCases() {
  const useCases = [
    {
      icon: Megaphone,
      title: "Marketing Teams",
      description: "Create campaigns, social media posts, and ad copy at scale",
      benefits: ["10x faster content creation", "Consistent brand voice", "A/B testing ready"],
      gradient: "from-violet-500 to-purple-500",
    },
    {
      icon: ShoppingBag,
      title: "E-commerce",
      description: "Generate product descriptions, emails, and promotional content",
      benefits: ["SEO-optimized descriptions", "Automated email sequences", "Higher conversions"],
      gradient: "from-fuchsia-500 to-pink-500",
    },
    {
      icon: Briefcase,
      title: "Agencies",
      description: "Deliver exceptional content for multiple clients efficiently",
      benefits: ["Multi-client management", "White-label solutions", "Scalable workflow"],
      gradient: "from-purple-500 to-indigo-500",
    },
    {
      icon: Users,
      title: "Content Creators",
      description: "Stay consistent with high-quality content across all platforms",
      benefits: ["Never run out of ideas", "Multi-platform publishing", "Audience growth tools"],
      gradient: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="use-cases" className="py-20 px-6 bg-white dark:bg-zinc-950">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-fuchsia-100 dark:bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-200 dark:border-fuchsia-500/20">
            Use Cases
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Built for Every Team
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Discover how different teams leverage our platform to achieve their goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-transparent transition-all duration-300"
            >
              {/* Gradient border effect on hover */}
              <div className={`absolute inset-0 bg-linear-to-r ${useCase.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative p-6 space-y-4">
                <div className={`w-14 h-14 rounded-xl bg-linear-to-r ${useCase.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <useCase.icon className="w-7 h-7 text-white" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
                    {useCase.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {useCase.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-2">
                  {useCase.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <div className={`w-1.5 h-1.5 rounded-full bg-linear-to-r ${useCase.gradient}`} />
                      <span className="text-sm text-zinc-700 dark:text-zinc-300">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
