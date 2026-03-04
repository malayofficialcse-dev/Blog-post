import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center text-center animate-fade-in py-20 px-4 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      
      <div className="space-y-8 max-w-4xl relative">
        <div className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-full bg-muted/5 text-sm font-medium animate-bounce shadow-sm">
          <Sparkles size={16} className="text-primary" />
          <span>New Features Released</span>
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black tracking-tight leading-[0.9] text-foreground">
          Digital <span className="text-primary underline decoration-primary/20 underline-offset-8">Experiences</span> Simplified.
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          The ultimate platform for modern developers. Share your journey, document your code, and build the future with DevConnect.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8">
          <Link href="/blog" className="btn-primary px-10 py-4 text-lg">
            Explore Insights
          </Link>
          <button className="px-10 py-4 border border-border rounded-2xl hover:bg-muted/10 transition-all font-bold text-lg">
            View Projects
          </button>
        </div>
        
        <div className="pt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
           <div className="p-8 glass rounded-3xl border-border/50">
              <h3 className="text-lg font-bold mb-2">Modern Tech</h3>
              <p className="text-sm text-muted-foreground">Built with Next.js 16, Turbopack, and TailwindCSS for peak performance.</p>
           </div>
           <div className="p-8 glass rounded-3xl border-border/50">
              <h3 className="text-lg font-bold mb-2">Beautiful Design</h3>
              <p className="text-sm text-muted-foreground">Premium glassmorphism UI with seamless Day and Night mode support.</p>
           </div>
           <div className="p-8 glass rounded-3xl border-border/50">
              <h3 className="text-lg font-bold mb-2">Full CRUD</h3>
              <p className="text-sm text-muted-foreground">Advanced Admin portal to manage your content effortlessly in real-time.</p>
           </div>
        </div>
      </div>
    </div>
  );
}