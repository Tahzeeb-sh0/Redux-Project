import React, { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Glass background */}
      <div className="backdrop-blur-xl bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="p-2 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg shadow-yellow-500/20 group-hover:scale-110 transition">
              <Sparkles className="text-black w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-wide text-white">
              Media<span className="text-yellow-400">Search</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {["Discover", "Images", "Videos", "AI Art"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/70 hover:text-yellow-400 transition relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-yellow-400 hover:after:w-full after:transition-all"
              >
                {item}
              </a>
            ))}

            <button className="ml-4 px-5 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold hover:scale-105 transition shadow-lg shadow-yellow-500/30">
              Get Started
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-black/90 backdrop-blur-xl px-6 py-6 space-y-4 border-b border-white/10">
          {["Discover", "Images", "Videos", "AI Art"].map((item) => (
            <a
              key={item}
              href="#"
              className="block text-white/80 hover:text-yellow-400 transition"
            >
              {item}
            </a>
          ))}
          
          <button  className="w-full mt-4 px-5 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
