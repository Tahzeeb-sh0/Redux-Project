import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab, selectActiveTab, selectResultsCount } from "../Redux/Slice/searchSlice";
import { 
  Image, 
  Video, 
  Palette, 
  Monitor, 
  FileImage, 
  ChevronLeft, 
  ChevronRight,
  Sparkles
} from "lucide-react";

const CategorySlider = () => {
  const dispatch = useDispatch();
  const activeTab = useSelector(selectActiveTab);
  const resultsCount = useSelector(selectResultsCount);
  
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  
  const categories = [
    { 
      name: "Images", 
      icon: Image,
      gradient: "from-blue-500 to-purple-600",
      description: "High-quality photos"
    },
    { 
      name: "Videos", 
      icon: Video,
      gradient: "from-red-500 to-pink-600",
      description: "HD video clips"
    },
    { 
      name: "Illustrations", 
      icon: Palette,
      gradient: "from-green-500 to-teal-600",
      description: "Digital artwork"
    },
    { 
      name: "Wallpapers", 
      icon: Monitor,
      gradient: "from-amber-500 to-orange-600",
      description: "Background images"
    },
    { 
      name: "GIFs", 
      icon: FileImage,
      gradient: "from-purple-500 to-indigo-600",
      description: "Animated GIFs"
    },
    { 
      name: "AI Generated", 
      icon: Sparkles,
      gradient: "from-pink-500 to-rose-600",
      description: "AI-created visuals"
    }
  ];

  // Check scrollability
  const checkScroll = () => {
    if (!sliderRef.current) return;
    
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
  };

  // Scroll functions
  const scrollLeft = () => {
    if (!sliderRef.current) return;
    
    sliderRef.current.scrollBy({
      left: -200,
      behavior: "smooth"
    });
  };

  const scrollRight = () => {
    if (!sliderRef.current) return;
    
    sliderRef.current.scrollBy({
      left: 200,
      behavior: "smooth"
    });
  };

  // Handle tab change
  const handleTabChange = (tabName) => {
    dispatch(setActiveTab(tabName));
  };

  // Check scroll on mount and resize
  useEffect(() => {
    checkScroll();
    
    const handleResize = () => {
      checkScroll();
    };
    
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="relative w-full max-w-6xl mx-auto px-4 py-6">
      {/* Left scroll button */}
      <button
        onClick={scrollLeft}
        disabled={!canScrollLeft}
        className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg transition-all ${
          canScrollLeft 
            ? "opacity-100 hover:scale-110" 
            : "opacity-0 cursor-not-allowed"
        }`}
        aria-label="Scroll categories left"
      >
        <ChevronLeft size={20} className="text-gray-700" />
      </button>

      {/* Category slider */}
      <div className="relative overflow-hidden">
        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide py-2 px-12 scroll-smooth"
          onScroll={checkScroll}
          style={{ scrollbarWidth: "none" }}
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeTab === category.name;
            const count = resultsCount[category.name] || 0;
            
            return (
              <div
                key={category.name}
                onClick={() => handleTabChange(category.name)}
                className={`
                  relative flex-shrink-0 flex flex-col items-center justify-center p-4 rounded-2xl
                  min-w-[140px] h-[140px] cursor-pointer transition-all duration-300
                  transform hover:scale-105
                  ${isActive 
                    ? "bg-gradient-to-br " + category.gradient + " text-white shadow-xl" 
                    : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
                  }
                `}
                aria-label={`Show ${category.name}`}
                aria-current={isActive ? "page" : undefined}
              >
                {/* Icon */}
                <div className={`
                  p-3 rounded-full mb-3 transition-all
                  ${isActive 
                    ? "bg-white/20 text-white" 
                    : "bg-gray-100 text-gray-600"
                  }
                `}>
                  <Icon size={24} />
                </div>
                
                {/* Name */}
                <h3 className="font-medium text-center">{category.name}</h3>
                
                {/* Description */}
                <p className={`
                  text-xs text-center mt-1
                  ${isActive ? "text-white/80" : "text-gray-500"}
                `}>
                  {category.description}
                </p>
                
                {/* Count badge */}
                {count > 0 && (
                  <div className={`
                    absolute top-2 right-2 inline-flex items-center justify-center h-6 w-6 text-xs rounded-full
                    ${isActive ? "bg-white/20 text-white" : "bg-gray-200 text-gray-700"}
                  `}>
                    {count > 999 ? "999+" : count}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right scroll button */}
      <button
        onClick={scrollRight}
        disabled={!canScrollRight}
        className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg transition-all ${
          canScrollRight 
            ? "opacity-100 hover:scale-110" 
            : "opacity-0 cursor-not-allowed"
        }`}
        aria-label="Scroll categories right"
      >
        <ChevronRight size={20} className="text-gray-700" />
      </button>
    </div>
  );
};

export default CategorySlider;