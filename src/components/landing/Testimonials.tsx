"use client";

import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechCorp",
      image: "👩‍💼",
      content: "This platform has transformed how we create content. We're now producing 5x more content in half the time!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Content Creator",
      company: "Independent",
      image: "👨‍💻",
      content: "The AI suggestions are incredibly accurate. It feels like having a writing partner who never runs out of ideas.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "E-commerce Manager",
      company: "ShopHub",
      image: "👩‍🦰",
      content: "Our product descriptions are now more engaging and SEO-optimized. Sales have increased by 30%!",
      rating: 5,
    },
    {
      name: "David Kim",
      role: "Agency Owner",
      company: "Creative Labs",
      image: "👨‍🎨",
      content: "Managing multiple clients is so much easier now. The quality and speed are unmatched.",
      rating: 5,
    },
    {
      name: "Lisa Anderson",
      role: "Social Media Manager",
      company: "BrandBoost",
      image: "👩",
      content: "Scheduling and creating content for multiple platforms has never been this simple. Highly recommended!",
      rating: 5,
    },
    {
      name: "James Wilson",
      role: "Startup Founder",
      company: "InnovateTech",
      image: "👨",
      content: "As a small team, this tool helps us compete with larger companies. The ROI is incredible.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 px-6 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Loved by Thousands
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            See what our customers have to say about their experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-violet-500 dark:hover:border-violet-500 transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-zinc-700 dark:text-zinc-300 mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-linear-to-r from-violet-100 to-fuchsia-100 dark:from-violet-500/20 dark:to-fuchsia-500/20 flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold text-zinc-900 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
