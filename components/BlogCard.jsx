import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

export default function BlogCard({ blog }) {
  return (
    <div className="glass p-1 rounded-3xl card-hover group h-full">
      <div className="relative h-48 w-full bg-muted/20 rounded-2xl overflow-hidden mb-4 border border-border/50">
         {/* Placeholder for future images */}
         <div className="absolute inset-0 flex items-center justify-center opacity-20 transition-transform group-hover:scale-110 duration-500">
            <BookOpen size={64} />
         </div>
         <div className="absolute top-4 left-4">
            <span className="badge">{blog.category || "General"}</span>
         </div>
      </div>
      
      <div className="p-5 pt-0 space-y-4">
        <div className="space-y-2">
           <h2 className="text-2xl font-bold group-hover:text-primary transition-colors line-clamp-2 min-h-[4rem]">{blog.title}</h2>
           <p className="text-muted-foreground text-sm line-clamp-2 min-h-[2.5rem]">{blog.description || blog.content}</p>
        </div>
        
        <Link 
          href={`/blog/${blog.slug}`} 
          className="btn-primary w-full justify-center group/btn"
        >
          <span>Read Insight</span>
          <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}