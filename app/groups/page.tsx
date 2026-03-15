"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { getGroupsForUser, Group } from "@/lib/data";
import { Users, Lock } from "lucide-react";

export default function Groups() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [groups, setGroups] = useState<Group[]>([]);

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    if (!user) {
      router.push("/");
      return;
    }
    setCurrentUser(user);

    // For demo purposes, we'll use "user1" as the logged-in user
    const userGroups = getGroupsForUser("user1");
    setGroups(userGroups);
  }, [router]);

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Groups</h1>
          <p className="text-gray-600">Private groups you're a member of</p>
        </div>

        {groups.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <Lock className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-600 text-lg mb-2">You're not in any groups yet</p>
            <p className="text-gray-500">Ask a friend to invite you to their group!</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {groups.map((group) => (
              <Link
                key={group.id}
                href={`/groups/${group.id}`}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Lock className="text-purple-600" size={24} />
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Users size={16} />
                    <span>{group.members.length}</span>
                  </div>
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-2">{group.name}</h2>
                <p className="text-gray-600">{group.description}</p>
                
                {group.admins.includes("user1") && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded">
                      Admin
                    </span>
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
