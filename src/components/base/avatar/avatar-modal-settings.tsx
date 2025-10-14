"use client";

import { LogOut, UserRound } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/hooks/use-theme";
import { MonitorSmartphone, Moon, Palette, Sun } from "lucide-react";
import type { AvatarSettingsNavType, ThemeType } from "@/types";
import { Avatar } from "./avatar";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const user = {
  name: "João da Silva",
  email: "joao@gmail.com",
  avatar: "https://avatar.iran.liara.run/public/47",
  role: "ADMIN",
};

export const AvatarSettings = () => {
  const { theme, setTheme } = useTheme();

  const navigate = useRouter();

  const avatarSettingsNav: AvatarSettingsNavType[] = [
    {
      title: "Seu perfil",
      icon: UserRound,
      href: "/perfil",
    },
    // {
    //   title: "Suas progressões",
    //   icon: ChartNoAxesCombined,
    //   href: "/perfil/progressoes",
    // },
    // {
    //   title: "Suas anotações",
    //   icon: NotebookPen,
    //   href: "/perfil/anotacoes",
    // },
  ];

  const themeSettingsNav: AvatarSettingsNavType[] = [
    {
      icon: Sun,
      title: "light",
    },
    {
      icon: Moon,
      title: "dark",
    },
    {
      icon: MonitorSmartphone,
      title: "system",
    },
  ];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar rounded="lg" className="size-8" src={user.avatar} />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-72 p-3" align="start">
        <DropdownMenuLabel className="flex items-center gap-2 p-0 pb-3">
          <Avatar className="cursor-default" src={user.avatar} />
          <div className="p-0">
            <h3
              title={user.name}
              className="max-w-[16ch] truncate text-sm font-bold"
            >
              {user.name}
            </h3>
            <span
              title={user.email}
              className="block max-w-[25ch] truncate text-xs"
            >
              {user.email}
            </span>
          </div>
        </DropdownMenuLabel>

        {/* {user.role === "ADMIN" && (
          <>
            <DropdownMenuSeparator className="py-0" />
            <DropdownMenuGroup className="py-2">
              {adminAreaSettingsNav.map((item) => {
                if (item.separator) return null;
                return (
                  <DropdownMenuItem
                    key={item.title}
                    onClick={() => {
                      if (item.onClick) item.onClick();
                      if (item.href) navigate(item.href);
                      return;
                    }}
                    className="flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2">
                      {item.icon && <item.icon />}
                      {item.title}
                    </div>
                    {item.shortcut && (
                      <DropdownMenuShortcut>
                        {item.shortcut}
                      </DropdownMenuShortcut>
                    )}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuGroup>
          </>
        )} */}

        <DropdownMenuSeparator />

        <DropdownMenuGroup className="py-2">
          {avatarSettingsNav.map((item) => {
            if (item.separator)
              return <DropdownMenuSeparator key={window.crypto.randomUUID()} />;

            return (
              <DropdownMenuItem
                key={item.title}
                onClick={() => {
                  if (item.onClick) item.onClick();
                  if (item.href) navigate.push(item.href);
                  return;
                }}
                className="flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2">
                  {item.icon && <item.icon />}
                  {item.title}
                </div>
                {item.shortcut && (
                  <DropdownMenuShortcut>{item.shortcut}</DropdownMenuShortcut>
                )}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup className="py-0">
          <DropdownMenuItem className="flex cursor-default items-center justify-between gap-2 focus:bg-transparent">
            <div className="flex items-center gap-2">
              <Palette />
              Tema
            </div>
            <ul className="flex items-center rounded-sm border p-0.5">
              {themeSettingsNav.map((item) => (
                <li
                  key={item.title}
                  title={`Tema ${item.title === "dark" ? "Escuro" : item.title === "light" ? "Claro" : "Dispositivo"}`}
                  onClick={() => {
                    if (item.title) setTheme(item.title as ThemeType);
                  }}
                  className={cn(
                    "flex size-8 cursor-pointer items-center justify-center rounded-xs hover:bg-accent-foreground/10",
                    theme === item.title && "bg-accent-foreground/10"
                  )}
                >
                  {item.icon && <item.icon size={16} />}
                </li>
              ))}
            </ul>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup className="pt-2">
          <DropdownMenuItem onClick={() => alert("Sair")}>
            <LogOut />
            Sair
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
