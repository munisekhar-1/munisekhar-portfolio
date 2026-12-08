"use client";

import { useState, useEffect, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TiltCard from "../components/TiltCard";
import { Search, Calendar, Clock, ArrowRight, X, BookOpen, Share2, Check, Sparkles } from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
}

function renderInlineFormatting(text: string) {
  // Parse **bold** and `code` inline tokens cleanly
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-black/[0.05] text-foreground border border-black/[0.06]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function ArticleMarkdown({ content }: { content: string }) {
  const blocks = content.trim().split("\n\n");

  return (
    <div className="text-space-gray text-sm sm:text-[15px] leading-relaxed space-y-5">
      {blocks.map((block, i) => {
        const trimmed = block.trim();

        if (trimmed === "---") {
          return <hr key={i} className="border-black/[0.08] my-6" />;
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={i}
              className="text-foreground text-lg sm:text-xl font-extrabold tracking-tight pt-4 border-b border-black/[0.06] pb-2"
            >
              {trimmed.replace("### ", "")}
            </h3>
          );
        }

        if (trimmed.startsWith("#### ")) {
          return (
            <h4 key={i} className="text-foreground text-sm sm:text-base font-bold pt-2">
              {trimmed.replace("#### ", "")}
            </h4>
          );
        }

        if (trimmed.startsWith("```") && trimmed.endsWith("```")) {
          const lines = trimmed.split("\n");
          const codeBody = lines.slice(1, -1).join("\n");
          return (
            <pre
              key={i}
              className="font-mono text-[11px] sm:text-xs text-emerald-400 bg-neutral-950 border border-neutral-800 p-4 rounded-2xl overflow-x-auto leading-relaxed whitespace-pre"
            >
              {codeBody}
            </pre>
          );
        }

        if (trimmed.startsWith("|") && trimmed.includes("\n|")) {
          const rows = trimmed
            .split("\n")
            .map((r) => r.trim())
            .filter((r) => r.startsWith("|"));
          if (rows.length >= 2) {
            const parseRow = (row: string) =>
              row
                .slice(1, -1)
                .split("|")
                .map((cell) => cell.trim());
            const headers = parseRow(rows[0]);
            const bodyRows = rows.slice(2).map(parseRow);

            return (
              <div key={i} className="overflow-x-auto rounded-2xl border border-black/[0.08] bg-white/60">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-black/[0.08] bg-black/[0.03]">
                      {headers.map((h, hi) => (
                        <th key={hi} className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-wider text-foreground">
                          {renderInlineFormatting(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bodyRows.map((row, ri) => (
                      <tr key={ri} className="border-b border-black/[0.05] last:border-b-0">
                        {row.map((cell, ci) => (
                          <td key={ci} className="px-4 py-3 text-space-gray align-top">
                            {renderInlineFormatting(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
        }

        if (trimmed.startsWith("- ")) {
          return (
            <ul key={i} className="space-y-2.5 pl-5 list-disc">
              {trimmed.split("\n").map((li, j) => (
                <li key={j} className="text-space-gray">
                  {renderInlineFormatting(li.replace(/^- /, ""))}
                </li>
              ))}
            </ul>
          );
        }

        if (/^\d+\.\s/.test(trimmed)) {
          return (
            <ol key={i} className="space-y-2.5 pl-5 list-decimal">
              {trimmed.split("\n").map((li, j) => (
                <li key={j} className="text-space-gray">
                  {renderInlineFormatting(li.replace(/^\d+\.\s/, ""))}
                </li>
              ))}
            </ol>
          );
        }

        return <p key={i}>{renderInlineFormatting(trimmed)}</p>;
      })}
    </div>
  );
}

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.blogPosts) {
          setBlogPosts(data.blogPosts);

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

  const handleCopyLink = (postId: number) => {
    const shareUrl = `${window.location.origin}/blogs?id=${postId}`;
    navigator.clipboard?.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const categories = ["ALL", ...Array.from(new Set(blogPosts.map((post) => post.category)))];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = activeCategory === "ALL" || post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-titanium-starlight/20 selection:text-foreground">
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
    <main className="min-h-screen bg-transparent text-foreground relative flex flex-col justify-between selection:bg-titanium-starlight/20 selection:text-foreground">
      <div className="absolute top-0 inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(0,0,0,0.01)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 inset-0 bg-[radial-gradient(circle_at_50%_85%,rgba(0,0,0,0.01)_0%,transparent_60%)] pointer-events-none" />

      <Header />

      <div className="max-w-4xl mx-auto w-full px-6 sm:px-12 py-32 z-10 flex-grow">
        <div className="text-center mb-16">
          <span className="font-mono text-[10px] text-titanium-starlight uppercase tracking-[0.3em] block mb-4">
            ENGINEERING &amp; AI JOURNAL
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground mb-6 uppercase">
            BLOG REPOSITORY
          </h1>
          <p className="text-space-gray font-mono text-xs sm:text-sm max-w-xl mx-auto uppercase tracking-widest leading-relaxed">
            Exploring modern AI architectures, agentic MCP protocols, fintech gateways, and distributed systems.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-space-gray" />
            <input
              type="text"
              placeholder="SEARCH JOURNAL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-5 py-2.5 rounded-full bg-white/70 border border-black/[0.08] focus:border-titanium-starlight/60 focus:bg-white focus:outline-none text-xs font-mono uppercase tracking-widest text-foreground placeholder-space-gray transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-widest font-bold transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-black text-white shadow-sm"
                    : "text-space-gray hover:text-foreground bg-white/60 border border-black/[0.06]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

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
                <TiltCard className="neumorphic-3d-raised rounded-3xl w-full p-6 md:p-8 group relative" maxRotate={5}>
                  <div className="w-full text-left">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4 text-[10px] font-mono text-space-gray uppercase tracking-widest border-b border-apple-border pb-4">
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="font-extrabold text-titanium-starlight">{post.category}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{post.date}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{post.readTime}</span>
                        </span>
                      </div>

                      {post.id === 4 && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-titanium-starlight/15 border border-titanium-starlight/30 text-[9px] font-bold text-foreground">
                          <Sparkles className="w-3 h-3 text-titanium-starlight" />
                          <span>NEW &bull; AI</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl md:text-2xl font-extrabold text-foreground group-hover:text-titanium-starlight transition-colors duration-300 mb-3 leading-snug">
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

      <Footer />

      {/* Reading Pane Drawer */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 bg-black/35 backdrop-blur-lg z-50 flex justify-end"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#FCFCFA] border-l border-black/10 h-full overflow-y-auto px-6 sm:px-12 py-24 flex flex-col justify-between text-foreground shadow-2xl"
            >
              <div className="fixed top-6 right-6 sm:right-10 z-50 flex gap-2">
                <button
                  onClick={() => handleCopyLink(selectedPost.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-black/10 text-xs font-mono font-bold text-space-gray hover:text-foreground shadow-sm transition-colors cursor-pointer"
                  aria-label="Copy article link"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied" : "Share"}</span>
                </button>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-2.5 rounded-full bg-white/90 backdrop-blur-md border border-black/10 text-space-gray hover:text-foreground shadow-sm transition-colors cursor-pointer"
                  aria-label="Close reading panel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-grow pt-4">
                <div className="flex flex-wrap items-center gap-4 mb-6 text-[10px] font-mono text-space-gray uppercase tracking-widest border-b border-black/[0.06] pb-4">
                  <span className="font-extrabold text-titanium-starlight">{selectedPost.category}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{selectedPost.date}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{selectedPost.readTime}</span>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold text-foreground mb-8 leading-tight tracking-tight">
                  {selectedPost.title}
                </h2>

                <ArticleMarkdown content={selectedPost.content} />
              </div>

              <div className="border-t border-black/[0.06] pt-8 mt-14 text-center">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="inline-flex items-center gap-2 font-mono text-[10px] font-extrabold text-space-gray hover:text-foreground uppercase tracking-widest transition-colors cursor-pointer"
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
