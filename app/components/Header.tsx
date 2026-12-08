"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Events", href: "/evnts" },
    { name: "Blog", href: "/blogs" },
  ];

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl z-50 rounded-full transition-all duration-500 border ${
        scrolled || isOpen
          ? "bg-white/75 backdrop-blur-xl border-black/10 py-3 px-6 sm:px-8 shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
          : "bg-white/35 backdrop-blur-md border-black/5 py-4 px-6 sm:px-8"
      }`}
    >
      <div className="flex items-center justify-between w-full">
        {/* Monogram Logo */}
        <Link
          href="/"
          className="font-serif-elegant text-2xl italic font-extrabold tracking-tight text-foreground select-none hover:opacity-85 transition-opacity"
        >
          Munisekhar<span className="text-titanium-starlight font-sans">.</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full font-sans text-[13px] tracking-wide font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-black/5 text-foreground font-bold"
                    : "text-space-gray hover:text-foreground hover:bg-black/[0.03]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Call to Action */}
        <div className="hidden md:block">
          <Link
            href="/#contact"
            className="flex items-center gap-1 px-5 py-2 rounded-full bg-black text-white hover:bg-titanium-starlight hover:text-black font-sans text-xs font-bold tracking-wide transition-all duration-300 hover:scale-105 shadow-[0_4px_14px_rgba(0,0,0,0.12)]"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
          </Link>
        </div>

        {/* Mobile Navigation Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-space-gray hover:text-foreground transition-colors p-1.5 rounded-full hover:bg-black/5"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-[calc(100%+0.75rem)] left-0 w-full bg-white/95 backdrop-blur-2xl border border-black/10 rounded-3xl p-6 flex flex-col gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-mono text-xs uppercase tracking-[0.2em] font-medium px-4 py-2.5 rounded-2xl transition-colors ${
                    isActive
                      ? "bg-black/5 text-foreground font-bold"
                      : "text-space-gray hover:bg-black/[0.02]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
          <div className="h-[1px] bg-black/5 w-full" />
          <Link
            href="/#contact"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-black text-white font-mono text-xs uppercase tracking-widest font-extrabold hover:bg-titanium-starlight hover:text-black transition-colors"
          >
            <span>GET IN TOUCH</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
