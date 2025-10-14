import type { LucideIcon } from "lucide-react";

export type SidebarNavItem = {
  title: string;
  href?: string;
};

type SidebarNavDirectLink = SidebarNavItem & {
  icon: LucideIcon;
  items?: never;
};

type SidebarNavDropdown = {
  icon: LucideIcon;
  title: string;
  items: SidebarNavItem[];
  href?: never;
};

export type SidebarNavType = SidebarNavDirectLink | SidebarNavDropdown;
