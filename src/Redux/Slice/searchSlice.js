import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {
    query: "",
    activeTab: "",
    result: [],
    isLoading: false,
    error: null,
  },

  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
    },

    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },

    setResult: (state, action) => {
      state.result = action.payload;
      state.isLoading = false;
    },

    setIsLoading: (state, action) => {
      state.isLoading = true;
      state.error = null;
    },

    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },

    clearResult: (state) => {
      state.result = [];
    },
  },
});

export const { setQuery, setActiveTab, setResult, setIsLoading, setError } =
  searchSlice.actions;

export default searchSlice.reducer;
