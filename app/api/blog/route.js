import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Blog from "@/models/Blog";

export const GET = async (req) => {
    try {
        await connectDB();
        const host = req.headers.get("host") || "localhost";
        const protocol = host.includes("localhost") ? "http" : "https";
        const base = `${protocol}://${host}`;

        const { searchParams } = new URL(req.url, base);
        const slug = searchParams.get("slug");

        if (slug) {
            const blog = await Blog.findOne({ slug });
            return NextResponse.json(blog);
        }

        const blogs = await Blog.find().sort({ createdAt: -1 });
        return NextResponse.json(blogs);
    } catch (error) {
        console.error("Database error:", error);
        return NextResponse.json({ error: "Failed to fetch blogs", details: error.message }, { status: 500 });
    }
};

export const POST = async (req) => {
    try {
        await connectDB();
        const body = await req.json();
        const blog = await Blog.create(body);
        return NextResponse.json(blog);
    } catch (error) {
        console.error("Create blog error:", error);
        return NextResponse.json({ error: "Failed to create blog", details: error.message }, { status: 500 });
    }
};

export const PUT = async (req) => {
    try {
        await connectDB();
        const body = await req.json();
        const { id, ...updateData } = body;
        
        if (!id) return NextResponse.json({ error: "Blog ID required" }, { status: 400 });
        
        const blog = await Blog.findByIdAndUpdate(id, updateData, { new: true });
        return NextResponse.json(blog);
    } catch (error) {
        console.error("Update blog error:", error);
        return NextResponse.json({ error: "Failed to update blog", details: error.message }, { status: 500 });
    }
};

export const DELETE = async (req) => {
    try {
        await connectDB();
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        
        if (!id) return NextResponse.json({ error: "Blog ID required" }, { status: 400 });
        
        await Blog.findByIdAndDelete(id);
        return NextResponse.json({ message: "Blog deleted successfully" });
    } catch (error) {
        console.error("Delete blog error:", error);
        return NextResponse.json({ error: "Failed to delete blog", details: error.message }, { status: 500 });
    }
};