import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../Redux/Slice/searchSlice";
import { Search } from "lucide-react";

const SearchBar = () => {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(setQuery(search.trim()));
  };

  return (
    <div className="w-full min-h-[60vh] bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 flex flex-col items-center justify-center px-4">
      
      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 text-center">
        Discover Stunning Media
      </h1>

      <p className="text-white/90 text-sm md:text-base mb-8 text-center max-w-md">
        Search high-quality images and videos instantly
      </p>

      {/* Search Form */}
      <form
        onSubmit={submitHandler}
        className="group flex items-center w-full max-w-xl bg-white/95 backdrop-blur
                   rounded-full shadow-lg px-3 py-2
                   focus-within:ring-2 focus-within:ring-orange-400
                   transition-all duration-300"
      >
        {/* Icon */}
        <Search className="text-gray-400 ml-2" size={20} />

        {/* Input */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search images, videos..."
          required
          className="flex-1 px-4 py-2 bg-transparent outline-none text-gray-700
                     placeholder:text-gray-400 text-sm md:text-base"
        />

        {/* Button */}
        <button
          type="submit"
          disabled={!search.trim()}
          className="px-6 py-2 bg-red-500 text-white font-medium rounded-full
                     hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed
                     transition-all duration-200 active:scale-95"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
