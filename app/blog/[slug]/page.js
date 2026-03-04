import { headers } from "next/headers";

async function getBlog(slug) {
    const headerList = await headers();
    const host = headerList.get("host") || "localhost:3000";
    const protocol = host.includes("localhost") ? "http" : "https";
    
    // Using absolute URL to satisfy Next.js Server Component fetch requirements
    const res = await fetch(`${protocol}://${host}/api/blog?slug=${slug}`, {
        cache: "no-store",
    });
    
    if (!res.ok) {
        return null;
    }
    return res.json();
}

export default async function BlogDetail({ params }) {
    const { slug } = await params;
    const blog = await getBlog(slug);

    if (!blog) return (
        <div className="py-24 text-center space-y-4">
            <h1 className="text-4xl font-bold">Post Not Found</h1>
            <a href="/blog" className="text-primary hover:underline">Return to blog</a>
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto py-24 animate-fade-in space-y-8">
            <a href="/blog" className="text-muted hover:text-white transition-colors flex items-center gap-2 group">
                <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to insights
            </a>
            <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-black leading-tight tracking-tighter">{blog.title}</h1>
                <div className="flex items-center gap-4 text-sm text-muted">
                    <span className="px-3 py-1 bg-white/5 rounded-full border border-white/10 uppercase tracking-widest font-bold text-[10px]">Article</span>
                    <span>5 min read</span>
                </div>
            </div>
            <div className="glass p-8 md:p-12 rounded-3xl text-lg leading-relaxed text-neutral-300 whitespace-pre-wrap">
                {blog.content}
            </div>
        </div>
    );
}