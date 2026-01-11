import React from "react";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-3">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            Media<span className="text-amber-400">Search</span>
          </h2>
          <p className="mt-4 text-sm text-gray-400 max-w-sm">
            Discover high-quality images and videos instantly.  
            Fast, modern, and beautifully designed.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-amber-400 cursor-pointer">Home</li>
            <li className="hover:text-amber-400 cursor-pointer">Images</li>
            <li className="hover:text-amber-400 cursor-pointer">Videos</li>
            <li className="hover:text-amber-400 cursor-pointer">About</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Connect</h3>
          <div className="flex gap-4">
            <a className="hover:text-amber-400 transition">
              <Github />
            </a>
            <a className="hover:text-amber-400 transition">
              <Twitter />
            </a>
            <a className="hover:text-amber-400 transition">
              <Linkedin />
            </a>
            <a className="hover:text-amber-400 transition">
              <Instagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} MediaSearch. All rights reserved and developed by  <span className="text-amber-400 cursor-pointer
"><a href="https://github.com/Tahzeeb-sh0">Tahzeeb</a></span>
      </div>
    </footer>
  );
};

export default Footer;
