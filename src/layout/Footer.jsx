import React from "react";
import { Github, Twitter, Linkedin, Instagram, Heart, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-[#000000] to-slate-900 text-slate-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
               <div className="p-2 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg shadow-yellow-500/20 group-hover:scale-110 transition">
              <Sparkles className="text-black w-5 h-5" />
            </div>
              <h3 className="text-2xl font-bold text-white">MediaSearch</h3>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-md mb-6">
              Discover high-quality images and videos instantly. Fast, modern, and beautifully designed for creators who demand excellence.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { Icon: Github, href: "https://github.com/Tahzeeb-sh0", label: "GitHub" },
                { Icon: Twitter, href: "#", label: "Twitter" },
                { Icon: Linkedin, href: "https://www.linkedin.com/in/tahzeeb-shaikh/", label: "LinkedIn" },
                { Icon: Instagram, href: "https://www.instagram.com/t.ahzeeb/", label: "Instagram" }
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-gradient-to-br hover:from-yellow-500 hover:to-orange-500 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-orange-500/50"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Images", "Videos", "About", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-slate-400 hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Resources</h4>
            <ul className="space-y-3">
              {["Documentation", "API", "Support", "Privacy Policy", "Terms of Service"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} MediaSearch. All rights reserved.
            </p>
            <p className="text-slate-400 text-sm flex items-center gap-2">
              Crafted with <Heart className="w-4 h-4 text-yellow-500 fill-yellow-500 animate-pulse" /> by{" "}
              <span className="text-white font-medium">Tahzeeb</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;