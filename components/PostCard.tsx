"use client";

import { Post } from "@/lib/data";
import { ArrowUp, ArrowDown } from "lucide-react";

interface PostCardProps {
  post: Post;
  onVote: (postId: string, voteType: "up" | "down") => void;
  currentUserId: string;
}

export default function PostCard({ post, onVote, currentUserId }: PostCardProps) {
  const userVote = post.userVotes[currentUserId];

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <div className="flex flex-col items-center gap-1 pt-1">
            <button
              onClick={() => onVote(post.id, "up")}
              className={`p-1 rounded transition-colors ${
                userVote === "up"
                  ? "text-orange-500 bg-orange-50"
                  : "text-gray-400 hover:text-orange-500 hover:bg-orange-50"
              }`}
            >
              <ArrowUp size={20} />
            </button>
            <span className={`font-bold text-sm ${
              post.votes > 0 ? "text-orange-500" : post.votes < 0 ? "text-blue-500" : "text-gray-600"
            }`}>
              {post.votes}
            </span>
            <button
              onClick={() => onVote(post.id, "down")}
              className={`p-1 rounded transition-colors ${
                userVote === "down"
                  ? "text-blue-500 bg-blue-50"
                  : "text-gray-400 hover:text-blue-500 hover:bg-blue-50"
              }`}
            >
              <ArrowDown size={20} />
            </button>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm text-gray-500">
                Posted by <span className="font-medium text-gray-700">u/{post.authorName}</span>
              </span>
              <span className="text-gray-400">•</span>
              <span className="text-sm text-gray-500">{formatDate(post.createdAt)}</span>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h2>
            <p className="text-gray-700 mb-3">{post.description}</p>

            <div className="inline-block bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
              Opp: {post.oppName}
            </div>

            {post.imageUrl && (
              <div className="mt-3">
                <img
                  src={post.imageUrl}
                  alt={post.oppName}
                  className="rounded-lg w-full max-h-96 object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
