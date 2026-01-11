import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunks for API calls
export const fetchSearchResults = createAsyncThunk(
  'search/fetchResults',
  async ({ query, activeTab, filters, page = 1 }, { rejectWithValue }) => {
    try {
      // This would be your actual API call
      // const response = await searchAPI.fetch(query, activeTab, filters, page);
      
      // Mock response for demonstration
      const response = {
        results: [],
        totalResults: 0,
        currentPage: page,
        totalPages: 0
      };
      
      return response;
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'Failed to fetch search results',
        status: error.status || 500
      });
    }
  }
);

export const fetchSuggestions = createAsyncThunk(
  'search/fetchSuggestions',
  async (query, { rejectWithValue }) => {
    try {
      // This would be your actual API call
      // const response = await searchAPI.getSuggestions(query);
      
      // Mock response for demonstration
      const response = [];
      
      return response;
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'Failed to fetch suggestions',
        status: error.status || 500
      });
    }
  }
);

const searchSlice = createSlice({
  name: "search",
  initialState: {
    // Search parameters
    query: "",
    activeTab: "Images", // Images, Videos, All
    mediaType: "Images", // Added mediaType for more specific filtering
    
    // Results state
    results: [],
    totalResults: 0,
    currentPage: 1,
    perPage: 20,
    totalPages: 0,
    
    // Results count by type
    resultsCount: {
      Images: 0,
      Videos: 0,
      Illustrations: 0,
      Wallpapers: 0,
      GIFs: 0,
      total: 0
    },
    
    // UI state
    isLoading: false,
    isLoadingMore: false, // Separate loading state for pagination
    error: null,
    hasSearched: false,
    
    // Filters
    filters: {
      safeSearch: "moderate",
      orientation: "all",
      color: "all",
      category: "",
      size: "",
      license: "",
      sortBy: "relevant"
    },
    
    // Search history (persisted to localStorage)
    searchHistory: [],
    
    // Suggestions
    suggestions: [],
    suggestionsLoading: false,
    suggestionsError: null,
    
    // AI generation
    aiGenerated: false,
    aiPrompt: "",
    aiStyle: "realistic",
    aiLoading: false,
    aiError: null
  },

  reducers: {
    // Query actions
    setQuery: (state, action) => {
      state.query = action.payload;
      state.currentPage = 1; // Reset to first page on new query
    },
    
    clearQuery: (state) => {
      state.query = "";
    },

    // Tab/Media type actions
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
      state.results = [];
      state.error = null;
      state.currentPage = 1;
      state.hasSearched = false;
    },
    
    // Media type action (fixed incomplete action)
    setMediaType: (state, action) => {
      state.mediaType = action.payload;
      state.activeTab = action.payload; // Keep in sync with activeTab
      state.results = [];
      state.error = null;
      state.currentPage = 1;
      state.hasSearched = false;
    },

    // Results actions
    setResults: (state, action) => {
      const { results, totalResults, currentPage, totalPages, mediaType } = action.payload;
      state.results = results || [];
      state.totalResults = totalResults || 0;
      state.currentPage = currentPage || 1;
      state.totalPages = totalPages || 0;
      state.isLoading = false;
      state.hasSearched = true;
      state.error = null;
      
      // Update results count by type
      if (mediaType) {
        state.resultsCount[mediaType] = totalResults || 0;
      }
      
      // Update total count
      state.resultsCount.total = totalResults || 0;
    },
    
    appendResults: (state, action) => {
      const { results, totalResults, currentPage, totalPages, mediaType } = action.payload;
      state.results = [...state.results, ...(results || [])];
      state.totalResults = totalResults || state.totalResults;
      state.currentPage = currentPage || state.currentPage;
      state.totalPages = totalPages || state.totalPages;
      state.isLoadingMore = false;
      state.error = null;
      
      // Update results count by type
      if (mediaType) {
        state.resultsCount[mediaType] = totalResults || state.resultsCount[mediaType];
      }
      
      // Update total count
      state.resultsCount.total = totalResults || state.resultsCount.total;
    },
    
    clearResults: (state) => {
      state.results = [];
      state.totalResults = 0;
      state.currentPage = 1;
      state.totalPages = 0;
      state.hasSearched = false;
    },
    
    // Update results count directly
    updateResultsCount: (state, action) => {
      const { mediaType, count } = action.payload;
      if (mediaType && state.resultsCount[mediaType] !== undefined) {
        state.resultsCount[mediaType] = count;
        
        // Recalculate total
        state.resultsCount.total = Object.keys(state.resultsCount)
          .filter(key => key !== 'total')
          .reduce((sum, key) => sum + state.resultsCount[key], 0);
      }
    },

    // Loading state actions
    setIsLoading: (state, action) => {
      state.isLoading = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },
    
    startLoading: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    
    stopLoading: (state) => {
      state.isLoading = false;
    },
    
    setIsLoadingMore: (state, action) => {
      state.isLoadingMore = action.payload;
      if (action.payload) {
        state.error = null;
      }
    },

    // Error actions
    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
      state.isLoadingMore = false;
    },
    
    clearError: (state) => {
      state.error = null;
    },

    // Pagination actions
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
    
    nextPage: (state) => {
      if (state.currentPage < state.totalPages) {
        state.currentPage += 1;
      }
    },
    
    prevPage: (state) => {
      if (state.currentPage > 1) {
        state.currentPage -= 1;
      }
    },
    
    setPerPage: (state, action) => {
      state.perPage = action.payload;
      state.currentPage = 1; // Reset to first page
    },

    // Filter actions
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.currentPage = 1; // Reset to first page on filter change
    },
    
    updateFilter: (state, action) => {
      const { key, value } = action.payload;
      state.filters[key] = value;
      state.currentPage = 1;
    },
    
    resetFilters: (state) => {
      state.filters = {
        safeSearch: "moderate",
        orientation: "all",
        color: "all",
        category: "",
        size: "",
        license: "",
        sortBy: "relevant"
      };
      state.currentPage = 1;
    },

    // Search history actions
    addToSearchHistory: (state, action) => {
      const query = action.payload.trim();
      if (!query) return;
      
      // Remove if already exists
      state.searchHistory = state.searchHistory.filter(item => item !== query);
      
      // Add to beginning
      state.searchHistory.unshift(query);
      
      // Keep only last 10 searches
      if (state.searchHistory.length > 10) {
        state.searchHistory = state.searchHistory.slice(0, 10);
      }
    },
    
    removeFromSearchHistory: (state, action) => {
      state.searchHistory = state.searchHistory.filter(item => item !== action.payload);
    },
    
    clearSearchHistory: (state) => {
      state.searchHistory = [];
    },

    // Suggestions actions
    setSuggestions: (state, action) => {
      state.suggestions = action.payload;
      state.suggestionsLoading = false;
      state.suggestionsError = null;
    },
    
    clearSuggestions: (state) => {
      state.suggestions = [];
    },

    // AI generation actions
    setAIGenerated: (state, action) => {
      state.aiGenerated = action.payload;
    },
    
    setAIPrompt: (state, action) => {
      state.aiPrompt = action.payload;
    },
    
    setAIStyle: (state, action) => {
      state.aiStyle = action.payload;
    },
    
    generateAI: (state, action) => {
      const { prompt, style } = action.payload;
      state.query = `AI: ${prompt}`;
      state.aiPrompt = prompt;
      state.aiStyle = style;
      state.aiGenerated = true;
      state.results = [];
      state.currentPage = 1;
    },
    
    setAILoading: (state, action) => {
      state.aiLoading = action.payload;
      if (action.payload) {
        state.aiError = null;
      }
    },
    
    setAIError: (state, action) => {
      state.aiError = action.payload;
      state.aiLoading = false;
    },

    // Reset search state
    resetSearch: (state) => {
      state.query = "";
      state.results = [];
      state.totalResults = 0;
      state.currentPage = 1;
      state.totalPages = 0;
      state.isLoading = false;
      state.error = null;
      state.hasSearched = false;
    }
  },
  
  // Extra reducers for async thunks
  extraReducers: (builder) => {
    // Fetch search results
    builder
      .addCase(fetchSearchResults.pending, (state, action) => {
        // Check if this is a pagination request
        const isPagination = action.meta.arg.page > 1;
        
        if (isPagination) {
          state.isLoadingMore = true;
        } else {
          state.isLoading = true;
          state.results = []; // Clear results for new search
        }
        
        state.error = null;
      })
      .addCase(fetchSearchResults.fulfilled, (state, action) => {
        const { results, totalResults, currentPage, totalPages } = action.payload;
        const mediaType = action.meta.arg.activeTab;
        
        // Check if this is a pagination request
        const isPagination = action.meta.arg.page > 1;
        
        if (isPagination) {
          // Append results for pagination
          state.results = [...state.results, ...(results || [])];
          state.isLoadingMore = false;
        } else {
          // Replace results for new search
          state.results = results || [];
          state.isLoading = false;
        }
        
        state.totalResults = totalResults || 0;
        state.currentPage = currentPage || 1;
        state.totalPages = totalPages || 0;
        state.hasSearched = true;
        state.error = null;
        
        // Update results count by type
        if (mediaType && state.resultsCount[mediaType] !== undefined) {
          state.resultsCount[mediaType] = totalResults || 0;
        }
        
        // Update total count
        state.resultsCount.total = totalResults || 0;
      })
      .addCase(fetchSearchResults.rejected, (state, action) => {
        state.isLoading = false;
        state.isLoadingMore = false;
        state.error = action.payload;
      });
      
    // Fetch suggestions
    builder
      .addCase(fetchSuggestions.pending, (state) => {
        state.suggestionsLoading = true;
        state.suggestionsError = null;
      })
      .addCase(fetchSuggestions.fulfilled, (state, action) => {
        state.suggestions = action.payload;
        state.suggestionsLoading = false;
      })
      .addCase(fetchSuggestions.rejected, (state, action) => {
        state.suggestionsLoading = false;
        state.suggestionsError = action.payload;
      });
  }
});

// Export all actions
export const {
  setQuery,
  clearQuery,
  setActiveTab,
  setMediaType, // Added to exports
  setResults,
  appendResults,
  clearResults,
  updateResultsCount, // New action
  setIsLoading,
  startLoading,
  stopLoading,
  setIsLoadingMore,
  setError,
  clearError,
  setPage,
  nextPage,
  prevPage,
  setPerPage,
  setFilters,
  updateFilter,
  resetFilters,
  addToSearchHistory,
  removeFromSearchHistory,
  clearSearchHistory,
  setSuggestions,
  clearSuggestions,
  setAIGenerated,
  setAIPrompt,
  setAIStyle,
  generateAI,
  setAILoading,
  setAIError,
  resetSearch
} = searchSlice.actions;

export default searchSlice.reducer;

// Selectors
export const selectSearchState = (state) => state.search;
export const selectQuery = (state) => state.search.query;
export const selectResults = (state) => state.search.results;
export const selectActiveTab = (state) => state.search.activeTab;
export const selectMediaType = (state) => state.search.mediaType; // Added selector
export const selectIsLoading = (state) => state.search.isLoading;
export const selectIsLoadingMore = (state) => state.search.isLoadingMore;
export const selectError = (state) => state.search.error;
export const selectPagination = (state) => ({
  currentPage: state.search.currentPage,
  totalPages: state.search.totalPages,
  totalResults: state.search.totalResults,
  perPage: state.search.perPage
});
export const selectFilters = (state) => state.search.filters;
export const selectSearchHistory = (state) => state.search.searchHistory;
export const selectSuggestions = (state) => state.search.suggestions;
export const selectSuggestionsLoading = (state) => state.search.suggestionsLoading;
export const selectHasSearched = (state) => state.search.hasSearched;
export const selectAIGenerated = (state) => state.search.aiGenerated;
export const selectAIState = (state) => ({
  loading: state.search.aiLoading,
  error: state.search.aiError,
  prompt: state.search.aiPrompt,
  style: state.search.aiStyle
});

// New selector for results count
export const selectResultsCount = (state) => state.search.resultsCount;