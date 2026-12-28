import {
  BookOpen,
  HeartHandshake,
  House,
  Library,
  MessageCircle,
  Wind,
  type LucideIcon,
} from "lucide-react";

export interface AppNavItem {
  href: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
}

/** Primary app navigation, shared by the desktop rail and mobile tab bar. */
export const APP_NAV: AppNavItem[] = [
  { href: "/home", label: "Home", shortLabel: "Home", icon: House },
  { href: "/chat", label: "Chat", shortLabel: "Chat", icon: MessageCircle },
  { href: "/wellbeing", label: "Wellbeing Space", shortLabel: "Wellbeing", icon: BookOpen },
  { href: "/relief", label: "Stress Relief", shortLabel: "Relief", icon: Wind },
  { href: "/resources", label: "Resources", shortLabel: "Resources", icon: Library },
  { href: "/support", label: "Support Connect", shortLabel: "Support", icon: HeartHandshake },
];

export const SITE_NAV = [
  { href: "/#how-it-helps", label: "How it helps" },
  { href: "/wellbeing", label: "Wellbeing" },
  { href: "/resources", label: "Resources" },
  { href: "/#safety", label: "Safety" },
];

export const FOOTER_NAV = {
  explore: [
    { href: "/home", label: "Home" },
    { href: "/chat", label: "Talk to Mithra" },
    { href: "/wellbeing", label: "Wellbeing Space" },
    { href: "/relief", label: "Stress Relief" },
  ],
  support: [
    { href: "/resources", label: "Resources" },
    { href: "/support", label: "Support Connect" },
    { href: "/privacy", label: "Privacy & about" },
    { href: "/privacy#limits", label: "What Mithra can't do" },
  ],
} as const;
