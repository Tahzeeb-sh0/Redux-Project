import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Image,
  Music,
  Video,
  BookOpen,
  Headphones,
  Camera,
  Sparkles,
  FileImage,
} from "lucide-react";


const floatingImages = [
  "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  "https://images.unsplash.com/photo-1522199710521-72d69614c702",
];

/* ---------------- ANIMATIONS ---------------- */

const float = (duration = 6, distance = 20) => ({
  animate: { y: [0, -distance, 0] },
  transition: {
    duration,
    repeat: Infinity,
    ease: "easeInOut",
  },
});

/* ---------------- COMPONENT ---------------- */

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full bg-gradient-to-br from-slate-900 via-black to-slate-950 text-white overflow-hidden">

      {/* ---------- Glow Blobs ---------- */}
      <motion.div
        className="absolute top-20 left-10 w-80 h-80 bg-amber-400/20 blur-3xl rounded-full"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/* ---------- Floating Icons ---------- */}
      <motion.div {...float(6)} className="absolute top-32 left-20 text-white/20">
        <Camera size={40} />
      </motion.div>

      <motion.div {...float(7)} className="absolute top-40 right-32 text-white/20">
        <Music size={44} />
      </motion.div>

      <motion.div {...float(8)} className="absolute top-2/3 left-24 text-white/20">
        <Video size={48} />
      </motion.div>

      <motion.div {...float(6, 15)} className="absolute bottom-40 right-40 text-white/20">
        <BookOpen size={42} />
      </motion.div>

      <motion.div {...float(9)} className="absolute top-1/2 right-16 text-white/20">
        <Headphones size={46} />
      </motion.div>

      <motion.div {...float(7)} className="absolute bottom-24 left-32 text-white/20">
        <FileImage size={44} />
      </motion.div>

      <motion.div {...float(8)} className="absolute top-24 right-1/2 text-white/20">
        <Sparkles size={36} />
      </motion.div>

      {/* ---------- Floating Images ---------- */}
      {floatingImages.map((img, index) => (
        <motion.img
          key={index}
          src={img}
          alt="floating asset"
          className="absolute w-32 h-32 rounded-xl object-cover opacity-70 hidden md:block"
          style={{
            top: `${20 + index * 20}%`,
            left: index % 2 === 0 ? "8%" : "82%",
          }}
          {...float(10 + index)}
        />
      ))}

      {/* ---------- Hero Content ---------- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Everything Creators Need.
          <span className="block text-amber-400 mt-3">
            100% Free Digital Assets
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-6 text-gray-300 max-w-3xl mx-auto text-lg"
        >
          Millions of high-quality images, videos, icons, music, books,
          and creative resources — free for personal & commercial use.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10"
        >
          <Link to="/home">
            <button className="px-12 py-4 text-lg rounded-full bg-amber-400 text-black font-semibold hover:bg-amber-300 transition shadow-xl shadow-amber-400/30">
              Get Started
            </button>
          </Link>
        </motion.div>
      </div>

      {/* ---------- Upcoming Assets Slider ---------- */}
      <div className="relative z-10 mt-28">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold text-center mb-10"
        >
          🚀 Upcoming Assets
        </motion.h2>

      
      </div>

    </section>
  );
};

export default HeroSection;
