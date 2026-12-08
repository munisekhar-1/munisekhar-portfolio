"use client";

import { Mail, Phone, Github, ArrowUp, ArrowRight } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative bg-transparent border-t border-apple-border py-16 px-6 sm:px-12 md:px-24 overflow-hidden"
    >
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-titanium-starlight/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Logo & Call to Action */}
          <div className="md:col-span-6 space-y-6">
            <h3 className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-foreground to-space-gray font-sans tracking-tight">
              MUNISEKHAR UDAVALAPATI
            </h3>
            <p className="text-space-gray text-sm max-w-sm leading-relaxed font-mono">
              Architecting resilient fintech payment gateways, distributed Kafka pipelines, and compact AI systems.
            </p>
            <div className="flex gap-3">
              <a
                href="mailto:munisekharudavalapati@gmail.com"
                className="p-3 rounded-xl bg-white/60 border border-black/[0.06] text-space-gray hover:text-titanium-starlight hover:border-black/15 hover:bg-white transition-all duration-300 shadow-sm"
                title="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="tel:+919010406195"
                className="p-3 rounded-xl bg-white/60 border border-black/[0.06] text-space-gray hover:text-titanium-starlight hover:border-black/15 hover:bg-white transition-all duration-300 shadow-sm"
                title="Call Phone"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/munisekhar-1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/60 border border-black/[0.06] text-space-gray hover:text-titanium-starlight hover:border-black/15 hover:bg-white transition-all duration-300 shadow-sm"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:pl-12">
            <div>
              <span className="font-mono text-xs font-bold text-foreground uppercase tracking-wider block mb-4">
                Active Terminal
              </span>
              <ul className="space-y-2.5 text-sm font-mono text-space-gray">
                <li className="flex items-center gap-1.5 hover:text-foreground transition-colors duration-200">
                  <ArrowRight className="w-3 h-3 text-titanium-starlight" />
                  <span>Noida, UP, India</span>
                </li>
                <li className="flex items-center gap-1.5 hover:text-foreground transition-colors duration-200">
                  <ArrowRight className="w-3 h-3 text-titanium-starlight" />
                  <span>GMT +5:30 Core Time</span>
                </li>
                <li className="flex items-center gap-1.5 hover:text-foreground transition-colors duration-200">
                  <ArrowRight className="w-3 h-3 text-titanium-starlight" />
                  <span>Open to Backend &amp; AI Roles</span>
                </li>
              </ul>
            </div>

            <div>
              <span className="font-mono text-xs font-bold text-foreground uppercase tracking-wider block mb-4">
                Gateway Nodes
              </span>
              <ul className="space-y-2.5 text-sm font-mono text-space-gray">
                <li>
                  <a
                    href="https://github.com/munisekhar-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors duration-200"
                  >
                    &bull; GitHub Repositories
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:munisekharudavalapati@gmail.com"
                    className="hover:text-foreground transition-colors duration-200"
                  >
                    &bull; Direct Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-apple-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-space-gray">
          <span>&copy; {new Date().getFullYear()} Munisekhar Udavalapati. All Rights Reserved.</span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 bg-white/60 border border-black/[0.06] hover:border-black/15 text-space-gray hover:text-foreground hover:bg-white px-3.5 py-1.5 rounded-lg transition-all duration-200 cursor-pointer shadow-sm"
          >
            <span>Return to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
