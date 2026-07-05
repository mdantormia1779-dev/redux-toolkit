"use client";
import { fetchPosts } from "@/app/Features/posts/PostSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Post() {
  const dispatch = useDispatch();

  const { posts, isLoading, isError, error } = useSelector(
    (state) => state.posts,
  );

  // 🔥 API call
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  // ⏳ loading
  if (isLoading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  // ❌ error
  if (isError) {
    return <p className="text-center mt-10 text-red-500">Error: {error}</p>;
  }

  // ✅ data show
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Posts</h1>

      <div className="grid gap-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-4 border rounded-lg shadow-sm bg-white"
          >
            <h2 className="font-semibold text-lg">{post.title}</h2>
            <p className="text-gray-600">{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
