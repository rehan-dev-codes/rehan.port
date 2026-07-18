import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-t from-slate-900/50 to-transparent dark:from-slate-950/50">
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 100 100"
                className="w-8 h-8 text-cyan-400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M50 20L50 70M50 20L35 35M50 20L65 35"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="2"
                  opacity="0.3"
                />
              </svg>
              <span className="font-sora font-bold text-lg">Rehan Ansari</span>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-500">
              Crafting beautiful digital experiences with modern design and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-sora font-bold">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="text-slate-400 dark:text-slate-500 hover:text-cyan-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#projects" className="text-slate-400 dark:text-slate-500 hover:text-cyan-400 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#embeds" className="text-slate-400 dark:text-slate-500 hover:text-cyan-400 transition-colors">
                  Embeds
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 dark:text-slate-500 hover:text-cyan-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-sora font-bold">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-cyan-400 transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-cyan-400 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-cyan-400 transition-colors">
                  Tutorials
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-cyan-400 transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-sora font-bold">Connect</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-slate-800/50 hover:bg-cyan-400/20 text-slate-400 hover:text-cyan-400 rounded-lg transition-all duration-300"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800/50 hover:bg-cyan-400/20 text-slate-400 hover:text-cyan-400 rounded-lg transition-all duration-300"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-slate-800/50 hover:bg-cyan-400/20 text-slate-400 hover:text-cyan-400 rounded-lg transition-all duration-300"
                title="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@example.com"
                className="p-2 bg-slate-800/50 hover:bg-cyan-400/20 text-slate-400 hover:text-cyan-400 rounded-lg transition-all duration-300"
                title="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400 dark:text-slate-500">
            <p>
              © {currentYear} Rehan Ansari. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
