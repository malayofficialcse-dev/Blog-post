import Link from "next/link";

export default function BlogCard({ blog }) {
  return (
    <div className="glass p-6 rounded-2xl card-hover relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold mb-3">{blog.title}</h2>
      <p className="text-muted line-clamp-2 mb-6">{blog.content}</p>
      <Link 
        href={`/blog/${blog.slug}`} 
        className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all"
      >
        Read More <span>→</span>
      </Link>
    </div>
  );
}