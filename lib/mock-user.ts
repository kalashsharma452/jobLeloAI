/**
 * Mock profile payload — swap for API response typing later.
 * Example: `const user = await fetch('/api/me').then(r => r.json()) as ProfileUser`
 */
export type ActivityType = "application" | "interview" | "offer";

export interface ProfileUser {
  name: string;
  email: string;
  avatar: string | null;
  initials: string;
  joinedDate: string;
  connectedAccounts: {
    google: { connected: boolean; email: string };
    github: { connected: boolean; username: string };
  };
  preferences: {
    domains: string[];
    locations: string[];
    experience: string;
    salary: string;
  };
  stats: {
    totalApplications: number;
    activeApplications: number;
    interviews: number;
    offers: number;
    responseRate: number;
  };
  recentActivity: Array<{
    action: string;
    time: string;
    type: ActivityType;
  }>;
}

export const mockProfileUser: ProfileUser = {
  name: "Rahul Sharma",
  email: "rahul.sharma@gmail.com",
  avatar: null,
  initials: "RS",
  joinedDate: "January 2024",
  connectedAccounts: {
    google: {
      connected: true,
      email: "rahul.sharma@gmail.com",
    },
    github: {
      connected: true,
      username: "rahulsharma",
    },
  },
  preferences: {
    domains: ["Software Development", "Data Science", "Product Management"],
    locations: ["Bangalore", "Remote", "Hyderabad"],
    experience: "3-5 years",
    salary: "15-25 LPA",
  },
  stats: {
    totalApplications: 47,
    activeApplications: 12,
    interviews: 8,
    offers: 2,
    responseRate: 34,
  },
  recentActivity: [
    { action: "Applied to Google", time: "2 hours ago", type: "application" },
    { action: "Interview scheduled with Microsoft", time: "1 day ago", type: "interview" },
    { action: "Received offer from Amazon", time: "3 days ago", type: "offer" },
    { action: "Applied to Meta", time: "5 days ago", type: "application" },
  ],
};
