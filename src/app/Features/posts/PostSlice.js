import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getPosts } from "./PostApi";

// ✅ correct initial state (object)
const initialState = {
  posts: [],
  isLoading: false,
  isError: false,
  error: null,
};

// ✅ async thunk
export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async () => {
    const posts = await getPosts();
    return posts;
  }
);

// ✅ slice
const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      // 🔄 pending
      .addCase(fetchPosts.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })

      // ✅ fulfilled
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.posts = action.payload;
      })

      // ❌ rejected
      .addCase(fetchPosts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.error.message;
      });
  },
});

export default postSlice.reducer;