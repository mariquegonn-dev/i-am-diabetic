import { SidebarNavType } from "@/types/sidebar/sidebar.type";
import { ChartLine, Home } from "lucide-react";

export const mainLinksSidebarConfig: SidebarNavType[] = [
  {
    title: "Home",
    icon: Home,
    href: "/app",
  },
  {
    title: "Controle Glicêmico",
    icon: ChartLine,
  },
];
