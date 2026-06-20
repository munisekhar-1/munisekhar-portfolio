"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TiltCard from "../components/TiltCard";
import { Search, Calendar, Clock, ArrowRight, X, BookOpen, Share2 } from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string; // Markdown / Text content
}

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.blogPosts) {
          setBlogPosts(data.blogPosts);

          // Deep-link matching: automatically select a post if ID is present in URL
          const urlParams = new URLSearchParams(window.location.search);
          const postId = urlParams.get("id");
          if (postId) {
            const found = data.blogPosts.find((p: any) => p.id === parseInt(postId, 10));
            if (found) {
              setSelectedPost(found);
            }
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading blog posts:", err);
        setLoading(false);
      });
  }, []);

  const categories = ["ALL", ...Array.from(new Set(blogPosts.map((post) => post.category)))];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === "ALL" || post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-black/10 selection:text-black">
        <Header />
        <div className="max-w-4xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow flex items-center justify-center text-center">
          <p className="text-titanium-starlight font-mono text-xs uppercase tracking-widest animate-pulse">
            COMPILING JOURNAL ARCHIVES...
          </p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-black/10 selection:text-black">
      {/* Background radial spotlights */}
      <div className="absolute top-0 inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(0,0,0,0.01)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 inset-0 bg-[radial-gradient(circle_at_50%_85%,rgba(0,0,0,0.01)_0%,transparent_60%)] pointer-events-none" />

      {/* Header */}
      <Header />

      <div className="max-w-4xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow">
        {/* Page Titles */}
        <div className="text-center mb-16">
          <span className="font-mono text-[10px] text-titanium-starlight uppercase tracking-[0.3em] block mb-4">
            TECHNICAL JOURNAL
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground mb-6 uppercase">
            BLOG REPOSITORY
          </h1>
          <p className="text-space-gray font-mono text-xs sm:text-sm max-w-xl mx-auto uppercase tracking-widest leading-relaxed">
            Documenting architectural patterns, systems benchmarks, and engineering insights from daily developments.
          </p>
        </div>

        {/* Search & Categories Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-space-gray" />
            <input
              type="text"
              placeholder="SEARCH JOURNAL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-5 py-2.5 rounded-full bg-black/[0.02] border border-black/[0.05] focus:border-black/[0.12] focus:bg-white/50 focus:outline-none text-xs font-mono uppercase tracking-widest text-foreground placeholder-space-gray transition-all"
            />
          </div>

          {/* Categories Pill Container */}
          <div className="flex flex-wrap gap-1.5 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[9px] uppercase tracking-widest font-bold transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-black text-white shadow-sm"
                    : "text-space-gray hover:text-foreground bg-black/[0.01] border border-black/[0.05]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Post List */}
        <div className="space-y-6">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedPost(post)}
                className="w-full cursor-pointer flex"
              >
                <TiltCard className="neumorphic-3d-raised w-full p-6 md:p-8 group relative" maxRotate={5}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-black/[0.01] to-transparent pointer-events-none" />

                  <div className="w-full text-left">
                    {/* Metadata */}
                    <div className="flex flex-wrap items-center gap-4 mb-4 text-[9px] font-mono text-space-gray uppercase tracking-widest border-b border-apple-border pb-4">
                      <span className="font-extrabold text-titanium-starlight">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{post.date}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-extrabold text-foreground group-hover:text-titanium-starlight transition-colors duration-300 mb-4 leading-snug uppercase">
                      {post.title}
                    </h3>

                    <p className="text-space-gray text-xs sm:text-sm leading-relaxed mb-6">
                      {post.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-extrabold uppercase tracking-widest text-space-gray group-hover:text-titanium-starlight transition-colors">
                    <span>READ ARTICLE</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </TiltCard>
              </motion.article>
            ))
          ) : (
            <div className="text-center py-16 text-space-gray font-mono text-xs uppercase tracking-widest">
              No matching journal entries found.
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <Footer />

      {/* In-place Reading Pane Sheet (Luxurious Apple slide-up drawer) */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 bg-white/70 backdrop-blur-xl z-50 flex justify-end"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white/95 backdrop-blur-2xl border-l border-black/10 h-full overflow-y-auto px-6 sm:px-12 py-32 flex flex-col justify-between text-foreground shadow-2xl"
            >
              {/* Close Button & Share */}
              <div className="fixed top-6 right-6 sm:right-12 z-50 flex gap-2">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-2.5 rounded-full bg-white/80 backdrop-blur-md border border-black/10 text-space-gray hover:text-foreground shadow-sm transition-colors"
                  aria-label="Close reading panel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Main Content */}
              <div className="flex-grow">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-4 mb-6 text-[10px] font-mono text-space-gray uppercase tracking-widest border-b border-black/[0.05] pb-4">
                  <span className="font-extrabold text-titanium-starlight">
                    {selectedPost.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{selectedPost.date}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{selectedPost.readTime}</span>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground mb-8 leading-tight uppercase tracking-tight">
                  {selectedPost.title}
                </h2>

                {/* Simulated Markdown renderer inside reading sheet */}
                <div className="prose prose-xs text-space-gray text-xs sm:text-sm leading-relaxed space-y-6">
                  {selectedPost.content.trim().split("\n\n").map((para, i) => {
                    if (para.startsWith("### ")) {
                      return (
                        <h3 key={i} className="text-foreground text-base sm:text-lg font-bold tracking-tight uppercase pt-4 border-b border-black/[0.05] pb-2">
                          {para.replace("### ", "")}
                        </h3>
                      );
                    }
                    if (para.startsWith("#### ")) {
                      return (
                        <h4 key={i} className="text-foreground text-sm font-bold uppercase pt-2">
                          {para.replace("#### ", "")}
                        </h4>
                      );
                    }
                    if (para.startsWith("`") && para.endsWith("`")) {
                      return (
                        <pre key={i} className="font-mono text-[10px] sm:text-xs text-emerald-400 bg-neutral-950 shadow-[inset_4px_4px_10px_rgba(0,0,0,0.9),inset_-4px_-4px_10px_rgba(255,255,255,0.05)] border border-neutral-800 p-4 rounded-xl overflow-x-auto leading-normal whitespace-pre">
                          {para.replace(/`/g, "")}
                        </pre>
                      );
                    }
                    if (para.startsWith("- ")) {
                      return (
                        <ul key={i} className="space-y-2 pl-4">
                          {para.split("\n").map((li, j) => (
                            <li key={j} className="list-disc text-space-gray">
                              {li.replace("- ", "")}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={i}>{para}</p>;
                  })}
                </div>
              </div>

              {/* Back to index Link */}
              <div className="border-t border-black/[0.05] pt-8 mt-16 text-center">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="inline-flex items-center gap-2 font-mono text-[10px] font-extrabold text-space-gray hover:text-foreground uppercase tracking-widest transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>BACK TO JOURNAL INDEX</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
