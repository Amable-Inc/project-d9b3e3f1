"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/feed" className="text-xl font-bold text-purple-600">
            The Opp List
          </Link>
          
          <div className="flex gap-6">
            <Link
              href="/feed"
              className={`font-medium transition-colors ${
                isActive("/feed")
                  ? "text-purple-600"
                  : "text-gray-600 hover:text-purple-600"
              }`}
            >
              Feed
            </Link>
            <Link
              href="/groups"
              className={`font-medium transition-colors ${
                isActive("/groups")
                  ? "text-purple-600"
                  : "text-gray-600 hover:text-purple-600"
              }`}
            >
              Groups
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
