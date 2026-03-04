import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto pt-32 pb-12 text-center animate-fade-in">
      <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-tight">
        Building the <span className="text-primary italic">future</span> of web.
      </h1>
      <p className="text-xl text-muted max-w-2xl mx-auto mb-12">
        Full Stack Developer Portfolio + Blog. Exploring the intersection of design, code, and user experience.
      </p>
      <div className="flex justify-center gap-6">
        <Link href="/blog" className="btn-primary">Read Blog</Link>
        <button className="px-8 py-3 border border-white/10 rounded-xl hover:bg-white/5 transition-all font-semibold">View Projects</button>
      </div>
    </div>
  );
}