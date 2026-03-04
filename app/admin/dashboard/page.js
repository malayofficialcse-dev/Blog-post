"use client";

import { useState } from "react";

export default function Dashboard() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const createBlog = async () => {
    const slug = title.toLocaleLowerCase().replace(/ /g, "-");
    await fetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content, slug }),
    });
    alert("Blog created");
  };

  return (
    <div className="max-w-4xl mx-auto py-12 animate-fade-in">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-black">Management <span className="text-primary">Dashboard</span></h1>
        <button onClick={() => window.location.href = "/"} className="text-muted hover:text-white transition-colors">Back to site</button>
      </div>

      <div className="glass p-8 rounded-3xl space-y-6">
        <h2 className="text-xl font-bold mb-4">Create New Post</h2>
        
        <div className="space-y-2">
          <label className="text-sm font-medium px-1">Post Title</label>
          <input
            className="input-field"
            placeholder="How to build amazing things..."
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium px-1">Content</label>
          <textarea
            className="input-field min-h-[200px] resize-none"
            placeholder="Share your thoughts..."
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <button onClick={createBlog} className="btn-primary px-10">
          Publish Post
        </button>
      </div>
    </div>
  );
}
