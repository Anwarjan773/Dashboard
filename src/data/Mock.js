// src/data/mockData.js
export const statCardsData = [
  {
    id: 1,
    title: "Total Revenue",
    value: "$45,231",
    change: "+20.1%",
    isPositive: true,
    icon: "💰",
  },
  {
    id: 2,
    title: "Subscriptions",
    value: "+2,350",
    change: "+180.1%",
    isPositive: true,
    icon: "📊",
  },
  {
    id: 3,
    title: "Sales",
    value: "12,234",
    change: "-19%",
    isPositive: false,
    icon: "🛒",
  },
  {
    id: 4,
    title: "Active Now",
    value: "573",
    change: "+201",
    isPositive: true,
    icon: "👥",
  },
];

export const recentActivity = [
  { id: 1, user: "Sana ullah", action: "added new project", time: "2 min ago" },
  {
    id: 2,
    user: "Shahid Hussion",
    action: "completed task",
    time: "10 min ago",
  },
  { id: 3, user: "Imran Afridi", action: "uploaded file", time: "1 hour ago" },
  {
    id: 4,
    user: "Shah Fasial utmankhel",
    action: "commented on post",
    time: "2 hours ago",
  },
  { id: 5, user: "Eman mazai", action: "updated profile", time: "1 day ago" },
];

export const teamMembers = [
  {
    id: 1,
    name: "Anwar Jan",
    role: "Frontend Dev",
    status: "online",
    avatarColor: "bg-blue-500",
  },
  {
    id: 2,
    name: "Ejaz Amin",
    role: "Backend Dev",
    status: "offline",
    avatarColor: "bg-green-500",
  },
  {
    id: 3,
    name: "Abdullah ",
    role: "UI Designer",
    status: "online",
    avatarColor: "bg-purple-500",
  },
  {
    id: 4,
    name: "Nadim Ahmad",
    role: "Project Manager",
    status: "busy",
    avatarColor: "bg-yellow-500",
  },
  {
    id: 5,
    name: "Fayaz Ahmad",
    role: "Project  Manager",
    status: "busy",
    avatarColor: "bg-yellow-500",
  },
];

export const projectsProgress = [
  { id: 1, name: "Website Redesign", progress: 75, color: "bg-blue-500" },
  { id: 2, name: "Mobile App", progress: 45, color: "bg-green-500" },
  { id: 3, name: "API Development", progress: 90, color: "bg-purple-500" },
  { id: 4, name: "Documentation", progress: 30, color: "bg-yellow-500" },
];
