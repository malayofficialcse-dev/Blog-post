import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Blog from "@/models/Blog";

export const GET = async (req) => {
    await connectDB();

    // `req.url` can be a relative path when the request originates
    // from an internal fetch.  Provide a base so `new URL()` never fails.
    const host = req.headers.get("host") || "localhost";
    const protocol = host.includes(":") ? "http" : "http"; // keep simple
    const base = `${protocol}://${host}`;

    const { searchParams } = new URL(req.url, base);
    const slug = searchParams.get("slug");

    if (slug) {
        const blog = await Blog.findOne({ slug });
        return NextResponse.json(blog);
    }

    const blogs = await Blog.find().sort({ createdAt: -1 });
    return NextResponse.json(blogs);
};

export const POST = async (req) => {
    await connectDB();
    const body = await req.json();
    const blog = await Blog.create(body);
    return NextResponse.json(blog);
};