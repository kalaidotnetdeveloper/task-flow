import { FolderKanban, SquareCheckBig, Users, ChartColumn } from "lucide-react";

export const features = [
  {
    id: 1,
    title: "Project Tracking",
    description: "Organize and monitor all your projects in one centralized workspace",
    icon: FolderKanban,
    color: "text-blue-400", // ✅ individual color
  },
  {
    id: 2,
    title: "Task Management",
    description: "Break down projects into actionable tasks with priorities and deadlines",
    icon: SquareCheckBig,
    color: "text-green-400",
  },
  {
    id: 3,
    title: "Team Collaboration",
    description: "Work together seamlessly with real-time updates and communication.",
    icon: Users,
    color: "text-yellow-400",
  },
  {
    id: 4,
    title: "Analytics & Reporting",
    description: "Track progress and performance with insightful charts and reports",
    icon: ChartColumn,
    color: "text-rose-400",
  },
];
