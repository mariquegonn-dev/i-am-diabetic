import { SidebarTrigger } from "@/components/ui/sidebar";
import { AvatarSettings } from "../avatar/avatar-modal-settings";
export const SidebarNav = () => {
  return (
    <nav className="flex h-16 w-full items-center justify-between border-b px-3">
      <SidebarTrigger />
      <AvatarSettings />
    </nav>
  );
};
