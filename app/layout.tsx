import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata = {
  title: "DevConnect",
  description: "Modern Developer Portfolio + Blog",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased font-sans transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="px-6 md:px-12 min-h-screen max-w-7xl mx-auto">
            {children}
          </main>
          <footer className="py-20 text-center border-top border-border/50 mt-20">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
               <div className="text-xl font-bold">DevConnect</div>
               <div className="text-muted-foreground text-sm">© 2026 Designed & Built by Antigravity</div>
               <div className="flex gap-6 text-sm font-medium">
                  <a href="#" className="hover:text-primary">Twitter</a>
                  <a href="#" className="hover:text-primary">GitHub</a>
                  <a href="#" className="hover:text-primary">LinkedIn</a>
               </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}