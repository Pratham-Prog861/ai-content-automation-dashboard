"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export function FAQ() {
  const faqs = [
    {
      question: "How does the AI content generation work?",
      answer: "Our platform uses advanced AI models trained on vast amounts of data to understand context, tone, and style. Simply provide a prompt or topic, and the AI generates high-quality, relevant content in seconds.",
    },
    {
      question: "Can I customize the AI's writing style?",
      answer: "Yes! You can adjust tone, style, length, and other parameters to match your brand voice. The AI learns from your preferences over time to deliver increasingly personalized results.",
    },
    {
      question: "Is my data secure and private?",
      answer: "Absolutely. We use bank-level encryption and never share your data with third parties. All content you create remains your intellectual property, and we comply with GDPR and other data protection regulations.",
    },
    {
      question: "What types of content can I generate?",
      answer: "You can generate blog posts, social media content, product descriptions, email campaigns, ad copy, images, and much more. Our AI is versatile and handles various content formats.",
    },
    {
      question: "Do you offer a free trial?",
      answer: "Yes! We offer a 14-day free trial with full access to all features. No credit card required. You can explore the platform and see the results before committing.",
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel anytime from your account settings. There are no long-term contracts or cancellation fees. Your subscription will remain active until the end of your billing period.",
    },
    {
      question: "How many team members can I add?",
      answer: "It depends on your plan. Our Pro plan supports up to 5 team members, and our Enterprise plan offers unlimited seats with advanced collaboration features.",
    },
    {
      question: "Do you provide customer support?",
      answer: "Yes! We offer 24/7 customer support via email and live chat. Enterprise customers also get priority support and a dedicated account manager.",
    },
  ];

  return (
    <section id="faq" className="py-20 px-6 bg-white dark:bg-zinc-950">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-violet-100 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/20">
            FAQ
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Everything you need to know about our platform
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-zinc-200 dark:border-zinc-800 rounded-lg px-6 bg-white dark:bg-zinc-900 hover:border-violet-500 dark:hover:border-violet-500 transition-colors"
            >
              <AccordionTrigger className="text-left text-zinc-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-zinc-600 dark:text-zinc-400">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
