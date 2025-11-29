"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, Loader2, Copy, Check } from "lucide-react";

export function LiveDemo() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const contentTemplates: Record<string, string> = {
    "social media": `🌟 Exciting News! 🌟

Discover the power of sustainable living with our eco-friendly products! 

✨ 100% biodegradable materials
🌱 Carbon-neutral shipping
♻️ Supporting a greener future

Join thousands of conscious consumers making a difference. Your choice matters! 🌍

#EcoFriendly #Sustainable #GreenLiving #SaveThePlanet`,
    
    "blog": `# The Future of Sustainable Living

In today's rapidly evolving world, sustainability isn't just a trend—it's a necessity. Our eco-friendly products represent a commitment to preserving our planet while maintaining the quality of life we deserve.

## Why Choose Eco-Friendly?

Every purchase you make is a vote for the kind of world you want to live in. By choosing sustainable products, you're:

- **Reducing waste**: Our biodegradable materials break down naturally
- **Lowering carbon footprint**: Carbon-neutral shipping on every order
- **Supporting innovation**: Investing in sustainable technology
- **Creating impact**: Joining a community of conscious consumers

## Making a Difference Together

The journey to sustainability starts with small steps. Together, we can create lasting change for future generations.

Ready to make a difference? Start your eco-friendly journey today!`,
    
    "email": `Subject: Discover Our New Eco-Friendly Collection 🌿

Hi there,

We're thrilled to introduce our latest collection of sustainable products designed with both you and our planet in mind.

**What Makes Us Different:**

• 100% biodegradable materials
• Ethically sourced components  
• Carbon-neutral delivery
• 30-day satisfaction guarantee

For a limited time, enjoy 20% off your first order with code: GREEN20

Every product you choose helps reduce waste and supports a more sustainable future.

Browse the collection: [Shop Now]

Together, we can make a difference! 🌍

Best regards,
The Eco-Friendly Team

P.S. Share this with a friend who cares about sustainability!`,
    
    "product": `Premium Eco-Friendly Water Bottle | 750ml

**Product Description:**

Stay hydrated while saving the planet with our innovative stainless steel water bottle. Crafted from 100% recycled materials, this durable companion keeps drinks cold for 24 hours or hot for 12 hours.

**Key Features:**
• Double-wall vacuum insulation
• BPA-free & toxin-free
• Leak-proof design
• Dishwasher safe
• Lifetime warranty

**Eco-Impact:**
By using this reusable bottle, you'll prevent approximately 167 single-use plastic bottles from entering our oceans each year.

**Available in 5 colors:** Ocean Blue, Forest Green, Sunset Orange, Midnight Black, Arctic White

Make the switch. Make a difference. 🌊`,

    "default": `**AI-Generated Content**

Transform your ideas into compelling content instantly! Here's what our AI can create for you based on "${input}":

📝 **Engaging Copy**
Our advanced AI analyzes your input to generate contextually relevant, high-quality content that resonates with your audience. Whether you need social media posts, blog articles, or marketing copy, we've got you covered.

✨ **Key Benefits:**
• Save hours of content creation time
• Maintain consistent brand voice
• Generate SEO-optimized content
• Scale your content production effortlessly
• A/B test different variations instantly

🎯 **Perfect For:**
Marketing teams, content creators, agencies, e-commerce businesses, and anyone who needs quality content at scale.

Try different prompts like "social media post", "email newsletter", "blog article", or "product description" to see various content styles!`
  };

  const handleGenerate = () => {
    if (!input.trim()) return;
    
    setLoading(true);
    setOutput("");
    setCopied(false);
    
    // Simulate AI generation with typing effect
    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let generatedContent = contentTemplates.default;
      
      // Match input to appropriate template
      if (lowerInput.includes("social media") || lowerInput.includes("post") || lowerInput.includes("instagram") || lowerInput.includes("facebook")) {
        generatedContent = contentTemplates["social media"];
      } else if (lowerInput.includes("blog") || lowerInput.includes("article")) {
        generatedContent = contentTemplates["blog"];
      } else if (lowerInput.includes("email") || lowerInput.includes("newsletter")) {
        generatedContent = contentTemplates["email"];
      } else if (lowerInput.includes("product") || lowerInput.includes("description")) {
        generatedContent = contentTemplates["product"];
      }
      
      setOutput(generatedContent);
      setLoading(false);
    }, 2500);
  };

  const handleCopy = async () => {
    if (output) {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="demo" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 mb-4">
            <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            <span className="text-sm font-medium text-violet-700 dark:text-violet-300">
              Try It Now
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Live AI Demo
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Experience the power of our AI content generator. Enter a topic and watch the magic happen.
          </p>
        </div>

        <Card className="p-8 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
          <div className="space-y-6">
            {/* Input Section */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Enter your topic or prompt
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleGenerate()}
                  placeholder="e.g., Write a blog post about AI in marketing..."
                  className="flex-1 px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <Button
                  onClick={handleGenerate}
                  disabled={loading || !input.trim()}
                  className="bg-linear-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white px-8"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 w-4 h-4" />
                      Generate
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Output Section */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  AI-Generated Content
                </label>
                {output && !loading && (
                  <Button
                    onClick={handleCopy}
                    variant="ghost"
                    size="sm"
                    className="h-8"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 mr-1" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 mr-1" />
                        Copy
                      </>
                    )}
                  </Button>
                )}
              </div>
              <div className="relative min-h-80 max-h-[500px] overflow-y-auto p-4 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800">
                {loading ? (
                  <div className="space-y-3">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-4/6" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                ) : output ? (
                  <div className="prose prose-sm dark:prose-invert max-w-none">
                    <pre className="text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap font-sans text-sm leading-relaxed">
                      {output}
                    </pre>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <Sparkles className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mb-4" />
                    <p className="text-zinc-400 dark:text-zinc-500 font-medium">
                      Your generated content will appear here...
                    </p>
                    <p className="text-zinc-400 dark:text-zinc-500 text-sm mt-2">
                      Try entering a prompt above to see the magic! ✨
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Examples */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">✨ Quick Examples - Click to Try:</span>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              { text: "Social media post about eco-friendly products", emoji: "📱" },
              { text: "Email newsletter intro", emoji: "✉️" },
              { text: "Blog article about sustainability", emoji: "📝" },
              { text: "Product description for smartwatch", emoji: "⌚" },
            ].map((example) => (
              <button
                key={example.text}
                onClick={() => setInput(example.text)}
                className="text-sm px-4 py-2 rounded-full bg-violet-100 dark:bg-violet-500/10 hover:bg-violet-200 dark:hover:bg-violet-500/20 text-violet-700 dark:text-violet-300 transition-all hover:scale-105 border border-violet-200 dark:border-violet-500/20"
              >
                {example.emoji} {example.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
