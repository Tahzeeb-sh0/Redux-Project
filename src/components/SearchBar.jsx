import React, { useState, useEffect, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setQuery,
  setActiveTab,
  setIsLoading,
  setError,
  addToSearchHistory,
  setFilters,
  setMediaType,
} from "../Redux/Slice/searchSlice";
import {
  selectQuery,
  selectActiveTab,
  selectFilters,
  selectSearchHistory,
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
  Zap,
  Layers,
  ArrowRight,
  Star,
  Flame,
  Activity,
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
  const [focusedInput, setFocusedInput] = useState(false);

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

  // Handle form submission - FIXED VERSION
 const submitHandler = useCallback(
  (e) => {
    e.preventDefault();

    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    // Store history
    dispatch(addToSearchHistory(trimmedQuery));

    // Trigger search (loading handled in thunk)
    dispatch(
      fetchSearchResults({
        query: trimmedQuery,
        mediaType: activeTab,
        filters,
      })
    );

    setShowSuggestions(false);
  },
  [query, activeTab, filters, dispatch]
);


  

  // Quick search for trending tags - FIXED VERSION
  const quickSearch = useCallback(
    (value) => {
      // Set loading state to trigger search
      dispatch(setIsLoading(true));

      // Dispatch search query
      dispatch(setQuery(value));
      dispatch(setMediaType(activeTab));
    },
    [dispatch, activeTab]
  );

  // Handle voice search - FIXED VERSION
  const startVoiceSearch = useCallback(() => {
    if (!window.SpeechRecognition && !window.webkitSpeechRecognition) {
      alert(
        "Your browser doesn't support voice search. Please try Chrome or Edge."
      );
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;

      // Set loading state to trigger search
      dispatch(setIsLoading(true));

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

  // Generate AI image - FIXED VERSION
  const generateAIImage = useCallback(() => {
    if (!aiPrompt.trim()) return;

    // Set loading state to trigger search
    dispatch(setIsLoading(true));

    // In a real app, this would call an AI generation API
    dispatch(
      setQuery(`AI: ${aiPrompt} [Style: ${aiStyle}, Aspect: ${aiAspectRatio}]`)
    );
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

  // Handle media type selection - FIXED VERSION
  const handleMediaTypeChange = useCallback(
    (type) => {
      // Set loading state to trigger search when changing media type
      dispatch(setIsLoading(true));

      dispatch(setMediaType(type));
      dispatch(setActiveTab(type));
    },
    [dispatch]
  );

  // Apply filters - FIXED VERSION
  const applyFilters = useCallback(() => {
    // Set loading state to trigger search when applying filters
    dispatch(setIsLoading(true));

    dispatch(setFilters(filters));
    setShowFilters(false);
  }, [filters, dispatch]);

  // Update filter values
  const updateFilter = useCallback(
    (key, value) => {
      dispatch(
        setFilters({
          ...filters,
          [key]: value,
        })
      );
    },
    [filters, dispatch]
  );

  // Handle image upload
  const handleImageUpload = useCallback(() => {
    // In a real app, this would open a file picker or camera
    alert("Image search functionality would be implemented here");
  }, []);

  // Handle search when clicking on suggestions - FIXED VERSION
  const handleSuggestionClick = useCallback(
    (suggestion) => {
      // Set loading state to trigger search
      dispatch(setIsLoading(true));

      dispatch(setQuery(suggestion));
      setShowSuggestions(false);
    },
    [dispatch]
  );

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center px-4 overflow-hidden bg-gradient-to-br from-slate-900 via-[#090203] to-slate-900 py-5">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-rose-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 mb-6
                        bg-white/10 backdrop-blur-md rounded-full
                        text-sm text-white/80 border border-white/10"
        >
          <Sparkles size={16} className="text-amber-400" />
          <span className="font-medium">AI-powered Media Discovery</span>
          <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Discover & Create
          <span
            className="block text-transparent bg-clip-text
                           bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400"
          >
            Stunning Media
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-white/70 text-lg md:text-xl max-w-4xl mx-auto mb-10">
          Search millions of high-quality images, videos, GIFs and generate
          visuals instantly with AI.
        </p>

        {/* Search Box */}
        <div className="mt-10 relative" ref={searchRef}>
          <form
            onSubmit={submitHandler}
            className={`
              relative flex items-center w-full max-w-3xl mx-auto
              bg-white/10 backdrop-blur-xl
              border ${focusedInput ? "border-amber-400/50" : "border-white/20"}
              rounded-2xl p-1.5 shadow-2xl transition-all duration-300
              ${focusedInput ? "shadow-amber-400/20" : ""}
            `}
          >
            <div className="flex items-center w-full">
              <div className="flex items-center pl-4 pr-2">
                <Search className="text-white/60" size={22} />
              </div>

              <input
                type="text"
                value={query}
                onChange={(e) => dispatch(setQuery(e.target.value))}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    dispatch(fetchSearchResults(query)); // 🔥 trigger API/search
                    setShowSuggestions(false);
                  }
                }}
                onFocus={() => {
                  setShowSuggestions(true);
                  setFocusedInput(true);
                }}
                onBlur={() => {
                  setTimeout(() => {
                    setFocusedInput(false);
                    setShowSuggestions(false);
                  }, 150);
                }}
                placeholder="Search images, videos, AI art..."
                className="flex-1 bg-transparent py-4 px-2
             text-white placeholder:text-white/50
             outline-none text-base md:text-lg"
                aria-label="Search input"
              />

              {/* Voice Search Button */}
              <button
                type="button"
                onClick={startVoiceSearch}
                className={`
                  p-3 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all
                  ${isListening ? "animate-pulse text-amber-400" : ""}
                `}
                title="Voice Search"
                aria-label="Voice search"
              >
                {isListening ? (
                  <div className="relative">
                    <Mic size={20} />
                    <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full animate-ping"></span>
                  </div>
                ) : (
                  <Mic size={20} />
                )}
              </button>

              {/* Camera Search Button */}
              <button
                type="button"
                onClick={handleImageUpload}
                className="p-3 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all"
                title="Search by Image"
                aria-label="Search by image"
              >
                <Camera size={20} />
              </button>

              <button
                type="submit"
                disabled={!query.trim()}
                className="m-1 px-6 py-3 rounded-xl
                           bg-gradient-to-r from-amber-500 to-orange-500
                           text-white font-medium
                           hover:from-amber-600 hover:to-orange-600
                           focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-transparent
                           disabled:opacity-50 disabled:cursor-not-allowed
                           transition-all duration-300 flex items-center gap-2"
                aria-label="Submit search"
              >
                Search
                <ArrowRight size={18} />
              </button>
            </div>
          </form>

          {/* Search Suggestions Dropdown */}
          {showSuggestions && (
            <div
              ref={suggestionsRef}
              className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 w-full max-w-3xl bg-white/10 backdrop-blur-xl
                         border border-white/20 rounded-2xl p-4 z-20 shadow-2xl"
            >
              {searchHistory.length > 0 && (
                <div className="mb-4 pb-4 border-b border-white/10">
                  <div className="flex items-center justify-between px-2 mb-3">
                    <div className="flex items-center gap-2 text-white/60 text-sm font-medium">
                      <History size={16} />
                      <span>Recent searches</span>
                    </div>
                    <button
                      onClick={clearHistory}
                      className="text-white/40 hover:text-white/70 text-xs font-medium"
                      aria-label="Clear search history"
                    >
                      Clear all
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {searchHistory.slice(0, 5).map((item, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(item)}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-left text-white/70 
                                 bg-white/5 hover:bg-white/10 rounded-lg transition-all"
                        aria-label={`Search for ${item}`}
                      >
                        <Clock size={14} />
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 text-white/60 text-sm font-medium mb-3">
                  <TrendingUp size={16} />
                  <span>Trending suggestions</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {suggestions
                    .filter(
                      (suggestion) =>
                        suggestion
                          .toLowerCase()
                          .includes(query.toLowerCase()) &&
                        suggestion.toLowerCase() !== query.toLowerCase()
                    )
                    .slice(0, 5)
                    .map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-left text-white/70 
                                 bg-white/5 hover:bg-white/10 rounded-lg transition-all"
                        aria-label={`Search for ${suggestion}`}
                      >
                        <Search size={14} />
                        {suggestion}
                      </button>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Media Type Selection */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <button
            onClick={() => handleMediaTypeChange("all")}
            className={`
              flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300
              ${
                activeTab === "all"
                  ? "bg-white/20 text-white shadow-lg shadow-white/10"
                  : "bg-white/5 text-white/80 hover:bg-white/10"
              }
            `}
            aria-label="Search all media types"
          >
            <Grid3x3 size={18} />
            All
          </button>

          <button
            onClick={() => handleMediaTypeChange("Images")}
            className={`
              flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300
              ${
                activeTab === "Images"
                  ? "bg-white/20 text-white shadow-lg shadow-white/10"
                  : "bg-white/5 text-white/80 hover:bg-white/10"
              }
            `}
            aria-label="Search images"
          >
            <Image size={18} />
            Images
          </button>

          <button
            onClick={() => handleMediaTypeChange("Videos")}
            className={`
              flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300
              ${
                activeTab === "Videos"
                  ? "bg-white/20 text-white shadow-lg shadow-white/10"
                  : "bg-white/5 text-white/80 hover:bg-white/10"
              }
            `}
            aria-label="Search videos"
          >
            <Video size={18} />
            Videos
          </button>

          <button
            onClick={() => setShowAIModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium
                       bg-gradient-to-r from-amber-500/20 to-orange-500/20
                       border border-amber-400/30
                       text-white/90 hover:from-amber-500/30 hover:to-orange-500/30
                       transition-all duration-300"
            aria-label="Generate with AI"
          >
            <Wand2 size={18} className="text-amber-400" />
            AI Generate
          </button>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`
              flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300
              ${
                showFilters
                  ? "bg-white/20 text-white shadow-lg shadow-white/10"
                  : "bg-white/5 text-white/80 hover:bg-white/10"
              }
            `}
            aria-label={showFilters ? "Hide filters" : "Show filters"}
          >
            <Filter size={18} />
            Filters
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-8 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl max-w-3xl mx-auto">
            <h3 className="text-white font-medium mb-4 flex items-center gap-2">
              <SlidersHorizontal size={18} />
              Advanced Filters
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Safe Search */}
              <div>
                <div className="flex items-center gap-2 text-white/70 text-sm mb-3 font-medium">
                  <Shield size={16} />
                  <span>Safe Search</span>
                </div>
                <div className="flex gap-2">
                  {["off", "moderate", "strict"].map((level) => (
                    <button
                      key={level}
                      onClick={() => updateFilter("safeSearch", level)}
                      className={`
                        px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all
                        ${
                          filters.safeSearch === level
                            ? "bg-white/20 text-white shadow-md"
                            : "bg-white/5 text-white/60 hover:bg-white/10"
                        }
                      `}
                      aria-label={`Set safe search to ${level}`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Orientation */}
              <div>
                <div className="flex items-center gap-2 text-white/70 text-sm mb-3 font-medium">
                  <Layers size={16} />
                  <span>Orientation</span>
                </div>
                <div className="flex gap-2">
                  {["all", "horizontal", "vertical"].map((orient) => (
                    <button
                      key={orient}
                      onClick={() => updateFilter("orientation", orient)}
                      className={`
                        px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all
                        ${
                          filters.orientation === orient
                            ? "bg-white/20 text-white shadow-md"
                            : "bg-white/5 text-white/60 hover:bg-white/10"
                        }
                      `}
                      aria-label={`Set orientation to ${orient}`}
                    >
                      {orient}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div>
                <div className="flex items-center gap-2 text-white/70 text-sm mb-3 font-medium">
                  <Palette size={16} />
                  <span>Color</span>
                </div>
                <div className="flex gap-2">
                  {["all", "black_white", "color"].map((col) => (
                    <button
                      key={col}
                      onClick={() => updateFilter("color", col)}
                      className={`
                        px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all
                        ${
                          filters.color === col
                            ? "bg-white/20 text-white shadow-md"
                            : "bg-white/5 text-white/60 hover:bg-white/10"
                        }
                      `}
                      aria-label={`Set color to ${col.replace("_", " ")}`}
                    >
                      {col.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={applyFilters}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 
                         text-white font-medium hover:from-amber-600 hover:to-orange-600 
                         focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-transparent
                         transition-all duration-300 flex items-center gap-2"
                aria-label="Apply filters"
              >
                Apply Filters
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Trending */}
        <div className="mt-12">
          <div className="flex items-center justify-center gap-2 text-white/60 mb-4">
            <Flame size={18} className="text-orange-400" />
            <span className="text-sm font-medium">Trending searches</span>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "AI Portrait",
              "Cyberpunk",
              "Nature",
              "Minimal",
              "Wallpapers",
              "Abstract",
              "Vintage",
              "Neon",
            ].map((tag, index) => (
              <button
                key={tag}
                onClick={() => quickSearch(tag)}
                className={`
                    px-4 py-2 text-sm font-medium
                    bg-white/5 border border-white/10
                    text-white/70 rounded-full
                    hover:bg-white/10 hover:border-white/20
                    transition-all duration-300 flex items-center gap-2
                    ${index < 3 ? "border-amber-400/30 bg-amber-400/10" : ""}
                  `}
                aria-label={`Search for ${tag}`}
              >
                {index < 3 && <Star size={14} className="text-amber-400" />}
                {tag}
              </button>
            ))}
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
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 max-w-lg w-full border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg">
                  <Wand2 size={20} className="text-white" />
                </div>
                Generate with AI
              </h2>
              <button
                onClick={() => setShowAIModal(false)}
                className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all"
                aria-label="Close AI generation modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label
                  className="block text-white/70 text-sm font-medium mb-3"
                  htmlFor="ai-prompt"
                >
                  Describe what you want to generate
                </label>
                <textarea
                  id="ai-prompt"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="A majestic lion in a neon-lit cyberpunk city..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl
                             text-white placeholder:text-white/40 outline-none
                             focus:border-amber-400/50 transition-all resize-none"
                  rows={3}
                  aria-label="AI prompt description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    className="block text-white/70 text-sm font-medium mb-3"
                    htmlFor="ai-style"
                  >
                    Style
                  </label>
                  <select
                    id="ai-style"
                    value={aiStyle}
                    onChange={(e) => setAiStyle(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl
                               text-white outline-none focus:border-amber-400/50 transition-all"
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
                  <label
                    className="block text-white/70 text-sm font-medium mb-3"
                    htmlFor="ai-aspect"
                  >
                    Aspect Ratio
                  </label>
                  <select
                    id="ai-aspect"
                    value={aiAspectRatio}
                    onChange={(e) => setAiAspectRatio(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl
                               text-white outline-none focus:border-amber-400/50 transition-all"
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
                  className="flex-1 px-6 py-3 rounded-xl bg-white/10 text-white/80 hover:bg-white/15 transition-all font-medium"
                  aria-label="Cancel AI generation"
                >
                  Cancel
                </button>
                <button
                  onClick={generateAIImage}
                  disabled={!aiPrompt.trim()}
                  className="flex-1 px-6 py-3 rounded-xl
                             bg-gradient-to-r from-amber-500 to-orange-500
                             text-white font-medium
                             hover:from-amber-600 hover:to-orange-600
                             focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-transparent
                             disabled:opacity-50 disabled:cursor-not-allowed
                             transition-all duration-300 flex items-center justify-center gap-2"
                  aria-label="Generate AI image"
                >
                  <Zap size={18} />
                  Generate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default SearchBar;
