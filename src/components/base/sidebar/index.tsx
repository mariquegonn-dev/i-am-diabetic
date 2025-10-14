"use client";

/* eslint-disable @next/next/no-img-element */
import { ChevronRight, LogOut } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useTheme } from "@/hooks/use-theme";
import Link from "next/link";
import { titleToHref } from "@/lib/title-to-href";
import { cn } from "@/lib/utils";
import { mainLinksSidebarConfig } from "@/configs";

export function AppSidebar() {
  const { theme } = useTheme();
  const { isMobile, setOpenMobile, state, setOpen } = useSidebar();
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16 flex-row items-center justify-center border-b bg-background">
        {theme === "light" ? (
          <img src="/logo-dark.webp" className="h-auto w-[50px]" />
        ) : (
          <img src="/logo-light.webp" className="h-auto w-[50px]" />
        )}
      </SidebarHeader>

      <SidebarContent
        className={cn(
          "scrollbar-custom bg-background",
          state === "collapsed" && "gap-1"
        )}
      >
        <SidebarGroup className={cn(state === "collapsed" && "py-0")}>
          {state === "expanded" && <SidebarGroupLabel>Menu</SidebarGroupLabel>}

          <SidebarGroupContent>
            <SidebarMenu>
              {mainLinksSidebarConfig.map((item) => {
                if (!item?.items?.length) {
                  return (
                    <SidebarMenuItem key={item?.title}>
                      <SidebarMenuButton tooltip={item?.title}>
                        <Link
                          onClick={() => isMobile && setOpenMobile(false)}
                          href={item.href ?? `/app/${titleToHref(item.title)}`}
                          className="flex w-full items-center gap-2 py-2 text-sm"
                        >
                          <item.icon size={16} />

                          {state === "expanded" && (
                            <span className="truncate">{item?.title}</span>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                }
                return (
                  <Collapsible
                    key={item?.title}
                    asChild
                    className="group/collapsible"
                  >
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          tooltip={item?.title}
                          onClick={(e) => {
                            if (state === "collapsed") {
                              e.preventDefault();
                              setOpen(true);
                            }
                          }}
                        >
                          <item.icon size={16} />
                          <span className="truncate">{item?.title}</span>
                          <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item?.items?.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton asChild>
                                <Link
                                  onClick={() =>
                                    isMobile && setOpenMobile(false)
                                  }
                                  href={`/app/${titleToHref(subItem.title)}`}
                                  className="flex w-full items-center gap-2 py-2 text-sm"
                                >
                                  <span>{subItem.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenuButton
          className="justify-center"
          onClick={() => alert("Exiting...")}
          tooltip="Sair"
        >
          <LogOut />
          {state === "expanded" && "Sair"}
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
