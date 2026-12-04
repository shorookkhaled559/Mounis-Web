import { BookOpen, Droplets, GraduationCap, Languages, Landmark, Map, MoonStar, ScrollText, Trophy, type LucideIcon } from "lucide-react";
import type { Topic } from "@/lib/learn/types";

const ICONS: Record<Topic["icon"], LucideIcon> = {
  prayer: MoonStar,
  wudu: Droplets,
  tajweed: BookOpen,
  arabic: Languages,
  aqeedah: Landmark,
  sirah: ScrollText,
  quizzes: Trophy,
  paths: Map,
};

export function TopicIcon({ icon, className = "h-7 w-7" }: { icon: Topic["icon"]; className?: string }) {
  const Icon = ICONS[icon] ?? GraduationCap;
  return <Icon className={className} aria-hidden="true" />;
}
