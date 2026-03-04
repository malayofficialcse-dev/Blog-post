import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "DevConnect",
  description: "Developer Portfolio + Blog",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <Navbar />
        <main className="px-8 min-h-screen">
          {children}
        </main>
        <footer className="py-12 text-center text-muted text-sm border-t border-white/5 mt-24">
          © 2026 DevConnect • Built with passion
        </footer>
      </body>
    </html>
  );
}