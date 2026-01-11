import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ---------------- SLIDER DATA ---------------- */

const slides = [
  {
    title: "AI Generated Art",
    image: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba",
  },
  {
    title: "4K Stock Videos",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    title: "Free Icon Packs",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
  },
  {
    title: "Royalty-Free Music",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
  },
];

/* ---------------- ANIMATION VARIANTS ---------------- */

const slideVariants = {
  center: {
    scale: 1,
    rotateY: 0,
    x: 0,
    zIndex: 10,
    opacity: 1,
  },
  left: {
    scale: 0.85,
    rotateY: 35,
    x: "-45%",
    zIndex: 5,
    opacity: 0.6,
  },
  right: {
    scale: 0.85,
    rotateY: -35,
    x: "45%",
    zIndex: 5,
    opacity: 0.6,
  },
  hidden: {
    scale: 0.7,
    opacity: 0,
    zIndex: 0,
  },
};

/* ---------------- COMPONENT ---------------- */

const Slider = () => {
  const [index, setIndex] = useState(0);

  /* Auto Slide */
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const getPosition = (i) => {
    if (i === index) return "center";
    if (i === (index - 1 + slides.length) % slides.length) return "left";
    if (i === (index + 1) % slides.length) return "right";
    return "hidden";
  };

  return (
    <div className="w-full h-[500px] flex items-center justify-center perspective-[1200px] overflow-hidden">
      <div className="relative w-full max-w-6xl h-full">

        <AnimatePresence>
          {slides.map((slide, i) => (
            <motion.div
              key={i}
              variants={slideVariants}
              animate={getPosition(i)}
              transition={{
                duration: 0.8,
                ease: "easeInOut",
              }}
              drag={getPosition(i) === "center" ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(e, info) => {
                if (info.offset.x < -100)
                  setIndex((index + 1) % slides.length);
                if (info.offset.x > 100)
                  setIndex((index - 1 + slides.length) % slides.length);
              }}
              className="absolute inset-0 m-auto w-[320px] md:w-[420px] h-[420px] rounded-2xl overflow-hidden shadow-2xl cursor-grab bg-black"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                <h3 className="text-xl font-semibold text-white">
                  {slide.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default Slider;
