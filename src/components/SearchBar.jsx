import React, { useState, useEffect, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setQuery,
  setActiveTab,
  setIsLoading,
  setError,
  addToSearchHistory,
  setFilters,
  setMediaType
} from "../Redux/Slice/searchSlice";
import {
  selectQuery,
  selectActiveTab,
  selectFilters,
  selectSearchHistory
} from "../Redux/Slice/searchSlice";

import {
  Search,
  Sparkles,
  Image,
  Video,
  TrendingUp,
  Wand2,
  Mic,
  Camera,
  Clock,
  X,
  ChevronDown,
  Filter,
  Shield,
  History,
  Palette,
  Grid3x3,
  SlidersHorizontal,
} from "lucide-react";

const SearchBar = () => {
  // Local state for UI controls
  const [showAIModal, setShowAIModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiStyle, setAiStyle] = useState("realistic");
  const [aiAspectRatio, setAiAspectRatio] = useState("1:1");
  
  // Redux state
  const query = useSelector(selectQuery);
  const activeTab = useSelector(selectActiveTab);
  const filters = useSelector(selectFilters);
  const searchHistory = useSelector(selectSearchHistory);
  
  const dispatch = useDispatch();
  const searchRef = useRef(null);
  const suggestionsRef = useRef(null);
  
  // Sample suggestions - in a real app, these would come from an API
  const suggestions = [
    "Abstract art",
    "Nature photography",
    "City skyline",
    "Minimalist design",
    "Vintage posters",
    "Space exploration",
    "Wildlife photography",
    "Architecture",
  ];
  
  // Load search history from localStorage on component mount
  useEffect(() => {
    try {
      const history = JSON.parse(localStorage.getItem("searchHistory")) || [];
      if (history.length > 0) {
        // Only update if localStorage has data and Redux doesn't
        dispatch(addToSearchHistory(history[0])); // This will trigger the addToSearchHistory reducer
      }
    } catch (error) {
      console.error("Error loading search history:", error);
    }
  }, [dispatch]);
  
  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        suggestionsRef.current && 
        !suggestionsRef.current.contains(event.target) &&
        searchRef.current && 
        !searchRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  
  // Handle form submission
  const submitHandler = useCallback((e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    // Add to search history in Redux
    dispatch(addToSearchHistory(query.trim()));
    
    // Dispatch search query
    dispatch(setQuery(query.trim()));
    dispatch(setMediaType(activeTab));
    dispatch(setFilters(filters));
    
    setShowSuggestions(false);
  }, [query, activeTab, filters, dispatch]);
  
  // Quick search for trending tags
  const quickSearch = useCallback((value) => {
    dispatch(setQuery(value));
    dispatch(setMediaType(activeTab));
  }, [dispatch, activeTab]);
  
  // Handle voice search
  const startVoiceSearch = useCallback(() => {
    if (!window.SpeechRecognition && !window.webkitSpeechRecognition) {
      alert("Your browser doesn't support voice search. Please try Chrome or Edge.");
      return;
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    
    recognition.onstart = () => {
      setIsListening(true);
    };
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      dispatch(setQuery(transcript));
      setIsListening(false);
    };
    
    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
      alert(`Voice search error: ${event.error}. Please try again.`);
    };
    
    recognition.onend = () => {
      setIsListening(false);
    };
    
    try {
      recognition.start();
    } catch (error) {
      console.error("Error starting voice recognition:", error);
      setIsListening(false);
      alert("Failed to start voice recognition. Please try again.");
    }
  }, [dispatch]);
  
  // Generate AI image
  const generateAIImage = useCallback(() => {
    if (!aiPrompt.trim()) return;
    
    // In a real app, this would call an AI generation API
    dispatch(setQuery(`AI: ${aiPrompt} [Style: ${aiStyle}, Aspect: ${aiAspectRatio}]`));
    dispatch(setMediaType("AI"));
    setShowAIModal(false);
    setAiPrompt("");
  }, [aiPrompt, aiStyle, aiAspectRatio, dispatch]);
  
  // Clear search history
  const clearHistory = useCallback(() => {
    // In a real app, you would have a clearSearchHistory action
    localStorage.removeItem("searchHistory");
    // For now, we'll just reload the page to clear the history
    window.location.reload();
  }, []);
  
  // Handle media type selection
  const handleMediaTypeChange = useCallback((type) => {
    dispatch(setMediaType(type));
    dispatch(setActiveTab(type));
  }, [dispatch]);
  
  // Apply filters
  const applyFilters = useCallback(() => {
    dispatch(setFilters(filters));
    setShowFilters(false);
  }, [filters, dispatch]);
  
  // Update filter values
  const updateFilter = useCallback((key, value) => {
    dispatch(setFilters({
      ...filters,
      [key]: value
    }));
  }, [filters, dispatch]);
  
  // Handle image upload
  const handleImageUpload = useCallback(() => {
    // In a real app, this would open a file picker or camera
    alert("Image search functionality would be implemented here");
  }, []);
  
  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center px-4 overflow-hidden bg-[#0b0f1a]">
      {/* Background glow */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-rose-500/20 rounded-full blur-[120px]" />
      <div className="absolute top-1/3 -right-32 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6
                        bg-white/10 backdrop-blur rounded-full
                        text-sm text-white/80">
          <Sparkles size={16} className="text-rose-400" />
          AI-powered Media Discovery
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          Discover & Create
          <span className="block text-transparent bg-clip-text
                           bg-gradient-to-r from-rose-400 to-orange-400">
            Stunning Media
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-white/70 text-base md:text-lg max-w-2xl mx-auto">
          Search millions of high-quality images, videos, GIFs and generate
          visuals instantly with AI.
        </p>

        {/* Search Box */}
        <div className="mt-10 relative" ref={searchRef}>
          <form
            onSubmit={submitHandler}
            className="flex items-center gap-2 w-full
                       bg-white/10 backdrop-blur-xl
                       border border-white/10
                       rounded-2xl p-2 shadow-2xl"
          >
            <Search className="text-white/50 ml-3" size={20} />

            <input
              type="text"
              value={query}
              onChange={(e) => dispatch(setQuery(e.target.value))}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search images, videos, AI art..."
              className="flex-1 bg-transparent px-4 py-3
                         text-white placeholder:text-white/40
                         outline-none text-sm md:text-base"
              aria-label="Search input"
            />

            {/* Voice Search Button */}
            <button
              type="button"
              onClick={startVoiceSearch}
              className={`p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition ${
                isListening ? "animate-pulse text-rose-400" : ""
              }`}
              title="Voice Search"
              aria-label="Voice search"
            >
              <Mic size={20} />
            </button>

            {/* Camera Search Button */}
            <button
              type="button"
              onClick={handleImageUpload}
              className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition"
              title="Search by Image"
              aria-label="Search by image"
            >
              <Camera size={20} />
            </button>

            <button
              type="submit"
              disabled={!query.trim()}
              className="px-6 py-3 rounded-xl
                         bg-gradient-to-r from-rose-500 to-orange-500
                         text-white font-medium
                         hover:opacity-90 active:scale-95
                         disabled:opacity-50 disabled:cursor-not-allowed
                         transition-all"
              aria-label="Submit search"
            >
              Search
            </button>
          </form>

          {/* Search Suggestions Dropdown */}
          {showSuggestions && (
            <div 
              ref={suggestionsRef}
              className="absolute top-full mt-2 w-full bg-white/10 backdrop-blur-xl
                         border border-white/10 rounded-xl p-2 z-20"
            >
              {searchHistory.length > 0 && (
                <div className="mb-2 pb-2 border-b border-white/10">
                  <div className="flex items-center justify-between px-2 py-1">
                    <div className="flex items-center gap-2 text-white/60 text-sm">
                      <History size={14} />
                      <span>Recent searches</span>
                    </div>
                    <button
                      onClick={clearHistory}
                      className="text-white/40 hover:text-white/70 text-xs"
                      aria-label="Clear search history"
                    >
                      Clear
                    </button>
                  </div>
                  {searchHistory.slice(0, 5).map((item, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        dispatch(setQuery(item));
                        setShowSuggestions(false);
                      }}
                      className="flex items-center gap-2 w-full px-2 py-1.5 text-left text-white/70 hover:bg-white/10 rounded-lg transition"
                      aria-label={`Search for ${item}`}
                    >
                      <Clock size={14} />
                      {item}
                    </button>
                  ))}
                </div>
              )}
              
              <div className="px-2 py-1">
                <div className="flex items-center gap-2 text-white/60 text-sm mb-2">
                  <TrendingUp size={14} />
                  <span>Suggestions</span>
                </div>
                {suggestions
                  .filter(suggestion => 
                    suggestion.toLowerCase().includes(query.toLowerCase()) && 
                    suggestion.toLowerCase() !== query.toLowerCase()
                  )
                  .slice(0, 5)
                  .map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        dispatch(setQuery(suggestion));
                        setShowSuggestions(false);
                      }}
                      className="flex items-center gap-2 w-full px-2 py-1.5 text-left text-white/70 hover:bg-white/10 rounded-lg transition"
                      aria-label={`Search for ${suggestion}`}
                    >
                      <Search size={14} />
                      {suggestion}
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Media Type Selection */}
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          <button
            onClick={() => handleMediaTypeChange("all")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              activeTab === "all"
                ? "bg-white/20 text-white"
                : "bg-white/10 text-white/80 hover:bg-white/15"
            }`}
            aria-label="Search all media types"
          >
            <Grid3x3 size={18} />
            All
          </button>
          
          <button
            onClick={() => handleMediaTypeChange("Images")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              activeTab === "Images"
                ? "bg-white/20 text-white"
                : "bg-white/10 text-white/80 hover:bg-white/15"
            }`}
            aria-label="Search images"
          >
            <Image size={18} />
            Images
          </button>
          
          <button
            onClick={() => handleMediaTypeChange("Videos")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              activeTab === "Videos"
                ? "bg-white/20 text-white"
                : "bg-white/10 text-white/80 hover:bg-white/15"
            }`}
            aria-label="Search videos"
          >
            <Video size={18} />
            Videos
          </button>
          
          <button
            onClick={() => setShowAIModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg
                       bg-gradient-to-r from-rose-500/20 to-orange-500/20
                       border border-rose-500/30
                       text-white/90 hover:from-rose-500/30 hover:to-orange-500/30 transition"
            aria-label="Generate with AI"
          >
            <Wand2 size={18} className="text-rose-400" />
            Generate with AI
          </button>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              showFilters
                ? "bg-white/20 text-white"
                : "bg-white/10 text-white/80 hover:bg-white/15"
            }`}
            aria-label={showFilters ? "Hide filters" : "Show filters"}
          >
            <Filter size={18} />
            Filters
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-6 p-4 bg-white/10 backdrop-blur-xl border border-white/10 rounded-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Safe Search */}
              <div>
                <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
                  <Shield size={16} />
                  <span>Safe Search</span>
                </div>
                <div className="flex gap-2">
                  {["off", "moderate", "strict"].map((level) => (
                    <button
                      key={level}
                      onClick={() => updateFilter("safeSearch", level)}
                      className={`px-3 py-1 rounded-lg text-sm capitalize transition ${
                        filters.safeSearch === level
                          ? "bg-white/20 text-white"
                          : "bg-white/5 text-white/60 hover:bg-white/10"
                      }`}
                      aria-label={`Set safe search to ${level}`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Orientation */}
              <div>
                <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
                  <SlidersHorizontal size={16} />
                  <span>Orientation</span>
                </div>
                <div className="flex gap-2">
                  {["all", "horizontal", "vertical"].map((orient) => (
                    <button
                      key={orient}
                      onClick={() => updateFilter("orientation", orient)}
                      className={`px-3 py-1 rounded-lg text-sm capitalize transition ${
                        filters.orientation === orient
                          ? "bg-white/20 text-white"
                          : "bg-white/5 text-white/60 hover:bg-white/10"
                      }`}
                      aria-label={`Set orientation to ${orient}`}
                    >
                      {orient}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Color */}
              <div>
                <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
                  <Palette size={16} />
                  <span>Color</span>
                </div>
                <div className="flex gap-2">
                  {["all", "black_white", "color"].map((col) => (
                    <button
                      key={col}
                      onClick={() => updateFilter("color", col)}
                      className={`px-3 py-1 rounded-lg text-sm capitalize transition ${
                        filters.color === col
                          ? "bg-white/20 text-white"
                          : "bg-white/5 text-white/60 hover:bg-white/10"
                      }`}
                      aria-label={`Set color to ${col.replace("_", " ")}`}
                    >
                      {col.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                onClick={applyFilters}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-rose-500 to-orange-500 text-white font-medium hover:opacity-90 transition"
                aria-label="Apply filters"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}

        {/* Trending */}
        <div className="mt-10">
          <div className="flex items-center justify-center gap-2 text-white/60 mb-3">
            <TrendingUp size={18} />
            <span className="text-sm">Trending searches</span>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {["AI Portrait", "Cyberpunk", "Nature", "Minimal", "Wallpapers", "Abstract", "Vintage", "Neon"].map(
              (tag) => (
                <button
                  key={tag}
                  onClick={() => quickSearch(tag)}
                  className="px-4 py-2 text-sm
                             bg-white/5 border border-white/10
                             text-white/70 rounded-full
                             hover:bg-white/15 transition"
                  aria-label={`Search for ${tag}`}
                >
                  {tag}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* AI Generation Modal */}
      {showAIModal && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowAIModal(false)}
        >
          <div 
            className="bg-[#1a1f2e] rounded-2xl p-6 max-w-lg w-full border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Wand2 size={20} className="text-rose-400" />
                Generate with AI
              </h2>
              <button
                onClick={() => setShowAIModal(false)}
                className="p-1 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition"
                aria-label="Close AI generation modal"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2" htmlFor="ai-prompt">
                  Describe what you want to generate
                </label>
                <textarea
                  id="ai-prompt"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="A majestic lion in a neon-lit cyberpunk city..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg
                             text-white placeholder:text-white/40 outline-none
                             focus:border-rose-500/50 transition resize-none"
                  rows={3}
                  aria-label="AI prompt description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2" htmlFor="ai-style">
                    Style
                  </label>
                  <select
                    id="ai-style"
                    value={aiStyle}
                    onChange={(e) => setAiStyle(e.target.value)}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg
                               text-white outline-none focus:border-rose-500/50 transition"
                    aria-label="Select AI style"
                  >
                    <option value="realistic">Realistic</option>
                    <option value="artistic">Artistic</option>
                    <option value="anime">Anime</option>
                    <option value="cartoon">Cartoon</option>
                    <option value="3d">3D Render</option>
                    <option value="abstract">Abstract</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-white/70 text-sm mb-2" htmlFor="ai-aspect">
                    Aspect Ratio
                  </label>
                  <select
                    id="ai-aspect"
                    value={aiAspectRatio}
                    onChange={(e) => setAiAspectRatio(e.target.value)}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg
                               text-white outline-none focus:border-rose-500/50 transition"
                    aria-label="Select aspect ratio"
                  >
                    <option value="1:1">Square (1:1)</option>
                    <option value="16:9">Landscape (16:9)</option>
                    <option value="9:16">Portrait (9:16)</option>
                    <option value="4:3">Standard (4:3)</option>
                  </select>
                </div>
              </div>
              
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowAIModal(false)}
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white/80 hover:bg-white/15 transition"
                  aria-label="Cancel AI generation"
                >
                  Cancel
                </button>
                <button
                  onClick={generateAIImage}
                  disabled={!aiPrompt.trim()}
                  className="flex-1 px-4 py-2 rounded-lg
                             bg-gradient-to-r from-rose-500 to-orange-500
                             text-white font-medium
                             hover:opacity-90 active:scale-95
                             disabled:opacity-50 disabled:cursor-not-allowed
                             transition-all"
                  aria-label="Generate AI image"
                >
                  Generate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SearchBar;