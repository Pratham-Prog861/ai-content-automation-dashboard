"use client";

export function TrustedBy() {
  const logos = [
    { name: "Company 1" },
    { name: "Company 2" },
    { name: "Company 3" },
    { name: "Company 4" },
    { name: "Company 5" },
    { name: "Company 6" },
  ];

  return (
    <section className="py-16 px-6 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="container mx-auto">
        <h3 className="text-center text-sm font-semibold text-zinc-600 dark:text-zinc-400 mb-8">
          TRUSTED BY LEADING COMPANIES
        </h3>
        
        {/* Infinite scroll container */}
        <div className="relative overflow-hidden">
          <div className="flex animate-infinite-scroll">
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center min-w-[200px] mx-8"
              >
                <div className="flex items-center justify-center w-32 h-16 rounded-lg bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20">
                  <span className="text-sm font-bold text-violet-700 dark:text-violet-400">
                    {logo.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
