import type { NavLink, SidebarItem } from "@/types/navigation-types";

export const NAV_LINKS: NavLink[] = [
  { label: "home", href: "/" },
  { label: "support", href: "/support" },
  { label: "my account", href: "/account" },
];

export const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: "home", icon: "/icons/icon-home.svg", label: "Home", href: "/" },
  {
    id: "bag",
    icon: "/icons/icon-bag.svg",
    label: "Bag",
    href: "/bag",
  },
  {
    id: "chartpie",
    icon: "/icons/icon-chartpie.svg",
    label: "Chartpie",
    href: "/chartpie",
  },
  {
    id: "chartpiealt",
    icon: "/icons/icon-chartpiealt.svg",
    label: "Chartpiealt",
    href: "/chartpiealt",
  },
  { id: "box", icon: "/icons/icon-box.svg", label: "Box", href: "/box" },
];
