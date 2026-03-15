"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import PostCard from "@/components/PostCard";
import { getGroupsForUser, getPostsForGroups, mockPosts, Post } from "@/lib/data";

export default function Feed() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [sortBy, setSortBy] = useState<"new" | "top">("top");

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    if (!user) {
      router.push("/");
      return;
    }
    setCurrentUser(user);

    // For demo purposes, we'll use "user1" as the logged-in user
    const userGroups = getGroupsForUser("user1");
    const groupIds = userGroups.map((g) => g.id);
    const userPosts = getPostsForGroups(groupIds);
    setPosts(userPosts);
  }, [router]);

  const handleVote = (postId: string, voteType: "up" | "down") => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id !== postId) return post;

        const currentVote = post.userVotes["user1"];
        let newVotes = post.votes;
        const newUserVotes = { ...post.userVotes };

        // Remove previous vote effect
        if (currentVote === "up") newVotes -= 1;
        if (currentVote === "down") newVotes += 1;

        // Apply new vote if different from current
        if (currentVote === voteType) {
          // Unvote
          delete newUserVotes["user1"];
        } else {
          // New vote
          newUserVotes["user1"] = voteType;
          if (voteType === "up") newVotes += 1;
          if (voteType === "down") newVotes -= 1;
        }

        return { ...post, votes: newVotes, userVotes: newUserVotes };
      })
    );
  };

  const sortedPosts = [...posts].sort((a, b) => {
    if (sortBy === "top") return b.votes - a.votes;
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Your Feed</h1>
          
          <div className="flex gap-2">
            <button
              onClick={() => setSortBy("top")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                sortBy === "top"
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              }`}
            >
              Top
            </button>
            <button
              onClick={() => setSortBy("new")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                sortBy === "new"
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
              }`}
            >
              New
            </button>
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <p className="text-gray-600 text-lg mb-4">No posts yet in your groups</p>
            <p className="text-gray-500">Join some groups to see posts!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onVote={handleVote}
                currentUserId="user1"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
