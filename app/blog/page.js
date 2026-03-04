import { headers } from "next/headers";
import BlogCard from "../../components/BlogCard";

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
        <div className="max-w-6xl mx-auto space-y-12 py-12">
            <div className="space-y-4 text-center">
                <h1 className="text-5xl font-black">Latest <span className="text-secondary">Insights</span></h1>
                <p className="text-muted text-lg">Thoughts, stories and ideas from the world of development.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog) => (
                    <BlogCard key ={blog._id} blog={blog}/>
                ))}
            </div>
        </div>
    );
}
