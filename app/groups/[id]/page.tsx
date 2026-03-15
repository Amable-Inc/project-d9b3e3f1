"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PostCard from "@/components/PostCard";
import { getGroupById, getPostsForGroup, Post, Group } from "@/lib/data";
import { Plus, Users, Lock } from "lucide-react";

export default function GroupPage() {
  const router = useRouter();
  const params = useParams();
  const groupId = params.id as string;
  
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [group, setGroup] = useState<Group | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [sortBy, setSortBy] = useState<"new" | "top">("new");

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    if (!user) {
      router.push("/");
      return;
    }
    setCurrentUser(user);

    const foundGroup = getGroupById(groupId);
    if (!foundGroup) {
      router.push("/groups");
      return;
    }
    
    // Check if user is member
    if (!foundGroup.members.includes("user1")) {
      router.push("/groups");
      return;
    }

    setGroup(foundGroup);
    const groupPosts = getPostsForGroup(groupId);
    setPosts(groupPosts);
  }, [router, groupId]);

  const handleVote = (postId: string, voteType: "up" | "down") => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id !== postId) return post;

        const currentVote = post.userVotes["user1"];
        let newVotes = post.votes;
        const newUserVotes = { ...post.userVotes };

        if (currentVote === "up") newVotes -= 1;
        if (currentVote === "down") newVotes += 1;

        if (currentVote === voteType) {
          delete newUserVotes["user1"];
        } else {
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

  if (!currentUser || !group) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Lock className="text-purple-600" size={20} />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">{group.name}</h1>
              </div>
              <p className="text-gray-600 mb-4">{group.description}</p>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users size={16} />
                <span>{group.members.length} members</span>
              </div>
            </div>
            
            <Link
              href={`/groups/${groupId}/create-post`}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
            >
              <Plus size={20} />
              New Post
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Posts</h2>
          
          <div className="flex gap-2">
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
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <p className="text-gray-600 text-lg mb-4">No posts yet in this group</p>
            <Link
              href={`/groups/${groupId}/create-post`}
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Create First Post
            </Link>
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
