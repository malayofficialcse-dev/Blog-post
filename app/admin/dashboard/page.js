"use client";

import { useState, useEffect } from "react";
import { Trash2, Edit, Plus, ArrowLeft, Save, X } from "lucide-react";

export default function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    category: "Technology",
    slug: "",
  });

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/blog");
      const data = await res.json();
      setBlogs(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch blogs", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === "title" && !editingId ? { slug: value.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "") } : {})
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editingId ? "PUT" : "POST";
    const payload = editingId ? { id: editingId, ...formData } : formData;

    try {
      const res = await fetch("/api/blog", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert(editingId ? "Blog updated!" : "Blog created!");
        setEditingId(null);
        setFormData({ title: "", description: "", content: "", category: "Technology", slug: "" });
        fetchBlogs();
      }
    } catch (error) {
      alert("Error saving blog");
    }
  };

  const handleEdit = (blog) => {
    setEditingId(blog._id);
    setFormData({
      title: blog.title,
      description: blog.description || "",
      content: blog.content,
      category: blog.category || "Technology",
      slug: blog.slug,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this post?")) return;

    try {
      const res = await fetch(`/api/blog?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchBlogs();
      }
    } catch (error) {
      alert("Error deleting blog");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ title: "", description: "", content: "", category: "Technology", slug: "" });
  };

  return (
    <div className="max-w-6xl mx-auto py-12 animate-fade-in space-y-12">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
           <h1 className="text-4xl font-black">Admin <span className="text-primary">Dashboard</span></h1>
           <p className="text-muted-foreground">Manage your blog posts and content.</p>
        </div>
        <button onClick={() => window.location.href = "/"} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium">
           <ArrowLeft size={18} /> Back to site
        </button>
      </div>

      {/* Editor Section */}
      <section className="glass p-8 rounded-3xl space-y-8 border-primary/20 bg-primary/5">
        <div className="flex items-center gap-3">
           <div className="p-2 bg-primary rounded-xl text-white">
              {editingId ? <Edit size={24} /> : <Plus size={24} />}
           </div>
           <h2 className="text-2xl font-bold">{editingId ? "Edit Post" : "Create New Post"}</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold px-1 uppercase tracking-wider text-muted-foreground">Post Title</label>
            <input
              name="title"
              value={formData.title}
              required
              className="input-field"
              placeholder="e.g. The Future of Web Dev"
              onChange={handleInputChange}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold px-1 uppercase tracking-wider text-muted-foreground">Category</label>
            <select 
              name="category" 
              value={formData.category} 
              className="input-field"
              onChange={handleInputChange}
            >
               <option>Technology</option>
               <option>Design</option>
               <option>Career</option>
               <option>Lifestyle</option>
            </select>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold px-1 uppercase tracking-wider text-muted-foreground">Short Description</label>
            <input
              name="description"
              value={formData.description}
              required
              className="input-field"
              placeholder="A brief summary for the cards..."
              onChange={handleInputChange}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold px-1 uppercase tracking-wider text-muted-foreground">Content</label>
            <textarea
              name="content"
              value={formData.content}
              required
              className="input-field min-h-[250px] resize-none"
              placeholder="Write your story here..."
              onChange={handleInputChange}
            />
          </div>

          <div className="flex gap-4 md:col-span-2">
            <button type="submit" className="btn-primary px-8">
              <Save size={18} /> {editingId ? "Update Post" : "Publish Post"}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} className="px-6 py-2 border border-border rounded-xl hover:bg-muted/10 transition-all flex items-center gap-2 font-semibold">
                <X size={18} /> Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {/* List Section */}
      <section className="space-y-6">
         <h2 className="text-2xl font-bold px-1">All Posts</h2>
         {loading ? (
           <div className="text-center py-12 text-muted-foreground animate-pulse">Loading posts...</div>
         ) : (
           <div className="grid gap-4">
             {blogs.length === 0 ? (
               <div className="text-center py-12 glass rounded-3xl text-muted-foreground">No posts found. Start writing!</div>
             ) : (
               blogs.map((blog) => (
                 <div key={blog._id} className="glass p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-primary/30 transition-all group">
                    <div className="space-y-1">
                       <div className="flex items-center gap-2">
                          <span className="badge py-0.5 px-2 text-[10px]">{blog.category}</span>
                          <span className="text-xs text-muted-foreground">{new Date(blog.createdAt).toLocaleDateString()}</span>
                       </div>
                       <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{blog.title}</h3>
                       <p className="text-sm text-muted-foreground line-clamp-1">{blog.description}</p>
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                       <button onClick={() => handleEdit(blog)} className="flex-1 md:flex-none p-3 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all">
                          <Edit size={18} />
                       </button>
                       <button onClick={() => handleDelete(blog._id)} className="flex-1 md:flex-none p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all">
                          <Trash2 size={18} />
                       </button>
                    </div>
                 </div>
               ))
             )}
           </div>
         )}
      </section>
    </div>
  );
}
