export interface DemoUser {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  teaches: string[];
  wantsToLearn: string[];
  level: "Beginner" | "Intermediate" | "Advanced";
  availability: string;
  rating: number;
  reviewCount: number;
  exchangeCount: number;
  location?: string;
}

export const demoUsers: DemoUser[] = [
  {
    id: "1",
    name: "Aarav Mehta",
    bio: "Frontend developer passionate about UI design. Love building beautiful, performant web experiences.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    teaches: ["React", "JavaScript", "Tailwind CSS"],
    wantsToLearn: ["UI/UX Design", "Figma"],
    level: "Advanced",
    availability: "Weekends",
    rating: 4.8,
    reviewCount: 24,
    exchangeCount: 18,
    location: "Mumbai",
  },
  {
    id: "2",
    name: "Priya Sharma",
    bio: "Graphic designer and branding specialist. Turning ideas into visual stories since 2018.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    teaches: ["Figma", "Adobe XD", "Graphic Design"],
    wantsToLearn: ["React", "Web Development"],
    level: "Intermediate",
    availability: "Evenings",
    rating: 4.6,
    reviewCount: 19,
    exchangeCount: 14,
    location: "Delhi",
  },
  {
    id: "3",
    name: "Rohan Verma",
    bio: "Data enthusiast exploring AI and ML. Believes in the power of data to solve real-world problems.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    teaches: ["Python", "Machine Learning"],
    wantsToLearn: ["Public Speaking", "Communication Skills"],
    level: "Advanced",
    availability: "Weekdays",
    rating: 4.7,
    reviewCount: 21,
    exchangeCount: 16,
    location: "Bangalore",
  },
  {
    id: "4",
    name: "Neha Patel",
    bio: "Communication coach and soft skills trainer. Helping people find their voice and confidence.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    teaches: ["Public Speaking", "Communication"],
    wantsToLearn: ["Python", "AI Basics"],
    level: "Advanced",
    availability: "Flexible",
    rating: 4.9,
    reviewCount: 32,
    exchangeCount: 25,
    location: "Pune",
  },
  {
    id: "5",
    name: "Kabir Singh",
    bio: "Fitness trainer and productivity mentor. Helping you build a stronger body and sharper mind.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    teaches: ["Fitness Training", "Time Management"],
    wantsToLearn: ["Video Editing", "Content Creation"],
    level: "Intermediate",
    availability: "Weekends",
    rating: 4.5,
    reviewCount: 15,
    exchangeCount: 11,
    location: "Jaipur",
  },
];
