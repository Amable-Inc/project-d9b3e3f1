export interface User {
  id: string;
  username: string;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  members: string[]; // user ids
  admins: string[]; // user ids
}

export interface Post {
  id: string;
  groupId: string;
  authorId: string;
  authorName: string;
  title: string;
  description: string;
  imageUrl: string;
  oppName: string; // name of the person who is the opp
  votes: number;
  userVotes: { [userId: string]: "up" | "down" }; // track individual votes
  createdAt: Date;
}

// Mock data
export const mockGroups: Group[] = [
  {
    id: "1",
    name: "School Opps",
    description: "Keeping track of school drama",
    members: ["user1", "user2", "user3"],
    admins: ["user1"],
  },
  {
    id: "2",
    name: "Work Enemies",
    description: "Coworkers who get on our nerves",
    members: ["user1", "user2"],
    admins: ["user1"],
  },
  {
    id: "3",
    name: "Neighborhood Watch",
    description: "Sketchy people in the area",
    members: ["user1", "user3"],
    admins: ["user3"],
  },
];

export const mockPosts: Post[] = [
  {
    id: "1",
    groupId: "1",
    authorId: "user2",
    authorName: "sarah_cool",
    title: "This guy cut the lunch line AGAIN",
    description: "Every single day this dude walks straight to the front like he owns the place. No shame whatsoever.",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    oppName: "Jake from lunch period",
    votes: 24,
    userVotes: {},
    createdAt: new Date("2024-02-20T10:30:00"),
  },
  {
    id: "2",
    groupId: "2",
    authorId: "user2",
    authorName: "mike_works",
    title: "Takes credit for everyone's work",
    description: "Presented my entire project as his own in the meeting. Manager believed him too.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    oppName: "David from marketing",
    votes: 156,
    userVotes: {},
    createdAt: new Date("2024-02-19T14:20:00"),
  },
  {
    id: "3",
    groupId: "1",
    authorId: "user3",
    authorName: "alex_22",
    title: "Spread rumors about my friend",
    description: "Started telling everyone fake stories. Completely made up drama.",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    oppName: "Rachel from history class",
    votes: 89,
    userVotes: {},
    createdAt: new Date("2024-02-18T16:45:00"),
  },
  {
    id: "4",
    groupId: "3",
    authorId: "user3",
    authorName: "alex_22",
    title: "Loud music at 3 AM every night",
    description: "I have work in the morning and this inconsiderate person blasts music until dawn.",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    oppName: "Guy in apartment 4B",
    votes: 203,
    userVotes: {},
    createdAt: new Date("2024-02-17T22:10:00"),
  },
];

// Helper functions
export function getGroupsForUser(userId: string): Group[] {
  return mockGroups.filter((group) => group.members.includes(userId));
}

export function getPostsForGroups(groupIds: string[]): Post[] {
  return mockPosts.filter((post) => groupIds.includes(post.groupId));
}

export function getGroupById(id: string): Group | undefined {
  return mockGroups.find((group) => group.id === id);
}

export function getPostsForGroup(groupId: string): Post[] {
  return mockPosts.filter((post) => post.groupId === groupId);
}
