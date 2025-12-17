import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Calendar, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="container px-4 md:px-6 mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
              Travel Blog
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover travel tips, hidden gems, and stories from Japan
            </p>
          </div>

          <div className="text-center py-16 bg-card rounded-2xl border border-border shadow-sm">
            <div className="text-6xl mb-6">✍️</div>
            <h2 className="text-2xl font-serif font-bold text-primary mb-3">
              Coming Soon
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Our travel experts are preparing exciting stories, tips, and guides about Japan. 
              Stay tuned for our first posts!
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-8">
              <Calendar className="w-4 h-4" />
              <span>Expected Launch: January 2026</span>
            </div>
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
