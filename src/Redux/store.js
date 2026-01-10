import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "./Slice/searchSlice";

export const store = configureStore({
  reducer: {
    search: searchReducer,
  },
});
