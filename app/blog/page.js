import { headers } from "next/headers";
import BlogCard from "../../components/BlogCard";
import { Sparkles } from "lucide-react";

async function getBlogs() {
    const headerList = await headers();
    const host = headerList.get("host") || "localhost:3000";
    const protocol = host.includes("localhost") ? "http" : "https";
    
    const res = await fetch(`${protocol}://${host}/api/blog`, {
        cache: "no-store",
    });
    if (!res.ok) {
        throw new Error(`Failed to fetch blogs: ${res.status}`);
    }
    return res.json();
}

export default async function BlogPage(){
    const blogs = await getBlogs();

    return (
        <div className="max-w-7xl mx-auto space-y-20 py-24 animate-fade-in">
            {/* Header section */}
            <header className="space-y-6 text-center max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-xs font-black uppercase tracking-widest">
                   <Sparkles size={14} />
                   <span>The Dev Journal</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
                    Latest <span className="text-primary italic">Insights</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                    Exploring the bleeding edge of software engineering, design patterns, and creative problem solving.
                </p>
            </header>

            {/* Featured Post (Optional logic if we have many posts) */}
            {blogs.length > 0 && (
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {blogs.map((blog) => (
                      <BlogCard key ={blog._id} blog={blog}/>
                  ))}
               </div>
            )}
            
            {blogs.length === 0 && (
               <div className="text-center py-32 glass rounded-[3rem]">
                  <h2 className="text-2xl font-bold text-muted-foreground">No insights published yet.</h2>
                  <p className="text-muted-foreground mt-2">Check back soon for fresh content!</p>
               </div>
            )}
        </div>
    );
}
