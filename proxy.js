import { NextResponse } from "next/server";
import { verifyToken } from "./lib/auth";

export function proxy(req) {
    if (req.nextUrl.pathname.startsWith("/admin/dashboard")) {
        const token = req.cookies.get("token")?.value;
        if (!token || !verifyToken(token)) {
            // build an absolute URL so `new URL()` never throws
            const host = req.headers.get("host") || "localhost";
            const protocol = "http"; // adjust if using https
            const redirectUrl = new URL("/admin/login", `${protocol}://${host}`);
            return NextResponse.redirect(redirectUrl);
        }
    }
    return NextResponse.next();
}