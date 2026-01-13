import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/layout/Navbar";
import { Calendar, User, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import ReactMarkdown from "react-markdown";

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImageUrl: string | null;
  category: string;
  authorName: string;
  publishedAt: string | null;
}

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  
  const { data: post, isLoading, error } = useQuery<BlogPost>({
    queryKey: ["blog", slug],
    queryFn: async () => {
      const res = await fetch(`/api/blogs/${slug}`);
      if (!res.ok) throw new Error("Blog post not found");
      return res.json();
    },
    enabled: !!slug,
  });

  useEffect(() => {
    if (post) {
      document.title = `${post.title} | AA Japan Tours Blog`;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute("content", post.excerpt);
      }
    }
    return () => {
      document.title = "AA Japan Tours";
    };
  }, [post]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-32 pb-16">
          <div className="container px-4 md:px-6 mx-auto max-w-4xl flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-32 pb-16">
          <div className="container px-4 md:px-6 mx-auto max-w-4xl text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Blog Post Not Found</h1>
            <Button variant="outline" asChild>
              <Link href="/blogs">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <article className="container px-4 md:px-6 mx-auto max-w-4xl">
          <Button variant="ghost" className="mb-6 -ml-2" asChild>
            <Link href="/blogs">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>
          </Button>

          <header className="mb-8">
            <span className="bg-primary/90 text-white text-sm font-medium px-4 py-1.5 rounded-full">
              {post.category || "Travel"}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mt-4 mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {post.authorName}
              </span>
              {post.publishedAt && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
          </header>

          {post.coverImageUrl && (
            <img 
              src={post.coverImageUrl} 
              alt={post.title}
              className="w-full h-64 md:h-96 object-cover rounded-2xl mb-8 shadow-lg"
            />
          )}

          <div className="prose prose-lg max-w-none text-foreground prose-headings:text-primary prose-headings:font-serif prose-h2:text-2xl prose-h3:text-xl prose-p:leading-relaxed prose-img:rounded-xl prose-img:shadow-lg prose-img:my-6">
            <ReactMarkdown
              components={{
                img: ({ node, ...props }) => (
                  <img 
                    {...props} 
                    className="w-full rounded-xl shadow-lg my-6" 
                    loading="lazy"
                  />
                ),
                p: ({ node, children, ...props }) => (
                  <p {...props} className="mb-4 leading-relaxed">
                    {children}
                  </p>
                ),
                h2: ({ node, children, ...props }) => (
                  <h2 {...props} className="text-2xl font-serif font-bold text-primary mt-8 mb-4">
                    {children}
                  </h2>
                ),
                h3: ({ node, children, ...props }) => (
                  <h3 {...props} className="text-xl font-serif font-semibold text-primary mt-6 mb-3">
                    {children}
                  </h3>
                ),
                strong: ({ node, children, ...props }) => (
                  <strong {...props} className="font-semibold text-primary">
                    {children}
                  </strong>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          <div className="mt-12 pt-8 border-t">
            <Button variant="outline" asChild>
              <Link href="/blogs">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to All Articles
              </Link>
            </Button>
          </div>
        </article>
      </main>
    </div>
  );
}
