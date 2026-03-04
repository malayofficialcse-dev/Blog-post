import { headers } from "next/headers";
import { Clock, Tag, ChevronLeft } from "lucide-react";
import Link from "next/link";

async function getBlog(slug) {
    const headerList = await headers();
    const host = headerList.get("host") || "localhost:3000";
    const protocol = host.includes("localhost") ? "http" : "https";
    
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
        <div className="py-32 text-center space-y-6">
            <h1 className="text-6xl font-black opacity-20">404</h1>
            <h2 className="text-3xl font-bold">Post Not Found</h2>
            <Link href="/blog" className="btn-primary">Return to insights</Link>
        </div>
    );

    return (
        <article className="max-w-4xl mx-auto py-24 animate-fade-in space-y-12">
            <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group font-medium">
                <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
                <span>Back to insights</span>
            </Link>
            
            <div className="space-y-8">
                <div className="flex flex-wrap items-center gap-4 text-sm font-bold uppercase tracking-widest text-primary">
                    <span className="px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20">{blog.category || "General"}</span>
                    <div className="flex items-center gap-2 text-muted-foreground">
                       <Clock size={16} />
                       <span>5 min read</span>
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tighter">
                   {blog.title}
                </h1>
                
                <p className="text-2xl text-muted-foreground leading-relaxed italic border-l-4 border-primary pl-8 py-2">
                   {blog.description}
                </p>
                
                <div className="flex items-center gap-4 border-y border-border/50 py-6">
                   <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl">A</div>
                   <div>
                      <div className="font-bold">Antigravity AI</div>
                      <div className="text-xs text-muted-foreground">Published on {new Date(blog.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</div>
                   </div>
                </div>
            </div>

            {/* Content Body */}
            <div className="glass p-8 md:p-16 rounded-[2.5rem] mt-12 overflow-hidden border-border/30">
                <div className="prose prose-neutral dark:prose-invert max-w-none text-lg md:text-xl leading-relaxed whitespace-pre-wrap text-foreground/80">
                   {blog.content}
                </div>
            </div>

            {/* Bottom Tags */}
            {blog.tags && blog.tags.length > 0 && (
               <div className="flex flex-wrap gap-3 pt-12">
                  {blog.tags.map(tag => (
                     <span key={tag} className="flex items-center gap-1.5 px-4 py-2 bg-muted/20 border border-border rounded-xl text-sm font-medium">
                        <Tag size={14} /> {tag}
                     </span>
                  ))}
               </div>
            )}
        </article>
    );
}