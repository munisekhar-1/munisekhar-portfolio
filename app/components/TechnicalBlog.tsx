"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Calendar, Clock, ArrowUpRight, BookMarked, Sparkles } from "lucide-react";
import TiltCard from "./TiltCard";

interface Post {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  link: string;
}

export default function TechnicalBlog() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/portfolio-data.json")
      .then((res) => res.json())
      .then((data) => {
        if (data.blogPosts) {
          const mapped = data.blogPosts.map((post: any) => ({
            id: post.id,
            title: post.title,
            excerpt: post.summary,
            date: post.date,
            readTime: post.readTime,
            tags: [post.category],
            link: `/blogs?id=${post.id}`,
          }));
          setPosts(mapped);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading blog posts:", err);
        setLoading(false);
      });
  }, []);

  const tags = ["All", ...Array.from(new Set(posts.flatMap((post) => post.tags)))];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());

    const matchesTag = activeTag === "All" || post.tags.includes(activeTag);

    return matchesSearch && matchesTag;
  });

  if (loading) {
    return (
      <section className="relative min-h-screen py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center border-t border-black/5">
        <div className="max-w-4xl mx-auto w-full z-10 text-center py-20">
          <p className="text-titanium-starlight font-mono text-xs uppercase tracking-widest animate-pulse">
            LOADING ENGINEERING &amp; AI JOURNAL...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="blog"
      className="relative min-h-screen py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center border-t border-black/5"
    >
      <div className="absolute top-1/4 left-1/3 w-[400px] h-[450px] bg-titanium-starlight/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-apple-border pb-6">
          <div>
            <span className="text-titanium-starlight font-mono text-xs uppercase tracking-widest block mb-2">
              06 // Engineering &amp; AI Journal
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground uppercase">
              TECHNICAL BLOG
            </h2>
          </div>
          <p className="text-space-gray font-mono text-xs sm:text-sm max-w-sm mt-4 md:mt-0">
            Deep dives into modern AI engineering, MCP agentic systems, payment gateways, and distributed messaging.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-space-gray" />
            <input
              type="text"
              placeholder="Search AI & engineering articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/60 border border-black/[0.08] focus:border-titanium-starlight/60 focus:bg-white text-sm text-foreground outline-none transition-all duration-300 backdrop-blur-md"
            />
          </div>

          <div className="flex flex-wrap gap-2 max-w-md">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-3.5 py-1.5 rounded-full border text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                  activeTag === tag
                    ? "bg-black border-transparent text-white shadow-sm"
                    : "bg-white/50 border-black/[0.07] text-space-gray hover:text-foreground hover:border-black/15"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Stack */}
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post, idx) => {
                const isLatest = post.id === 4;
                return (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="w-full"
                  >
                    <Link href={post.link} className="block">
                      <TiltCard className="neumorphic-3d-raised rounded-3xl w-full p-6 sm:p-8 group cursor-pointer relative" maxRotate={5}>
                        <div className="absolute inset-0 bg-gradient-to-br from-titanium-starlight/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none rounded-3xl" />

                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-space-gray">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{post.date}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{post.readTime}</span>
                            </div>
                          </div>

                          {isLatest && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-titanium-starlight/15 border border-titanium-starlight/30 text-[10px] font-mono font-extrabold text-foreground uppercase tracking-wider">
                              <Sparkles className="w-3 h-3 text-titanium-starlight" />
                              <span>NEW &bull; AI</span>
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold text-foreground mb-3 group-hover:text-titanium-starlight transition-colors duration-200">
                          {post.title}
                        </h3>

                        <p className="text-space-gray text-sm leading-relaxed mb-6">
                          {post.excerpt}
                        </p>

                        <div className="flex items-center justify-between border-t border-apple-border pt-4 mt-6">
                          <div className="flex flex-wrap gap-1.5">
                            {post.tags.map((t) => (
                              <span
                                key={t}
                                className="font-mono text-[10px] bg-black/[0.03] text-space-gray border border-black/[0.06] px-2.5 py-0.5 rounded-full font-semibold"
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          <span className="flex items-center gap-1 font-mono text-xs font-bold text-space-gray group-hover:text-titanium-starlight transition-colors duration-200">
                            <span>Read Article</span>
                            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                          </span>
                        </div>
                      </TiltCard>
                    </Link>
                  </motion.article>
                );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 border border-dashed border-apple-border rounded-3xl"
              >
                <BookMarked className="w-8 h-8 text-space-gray mx-auto mb-3" />
                <p className="text-space-gray font-mono text-sm">
                  No publication modules match your search criteria.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
