import type { LucideIcon } from "lucide-react";

type DropdownDefault = {
  title?: string;
  icon?: LucideIcon;
  shortcut?: string;
  disabled?: boolean;
  separator?: never;
};

type DropdownSeparator = {
  separator: true;
  title?: never;
  icon?: never;
  shortcut?: never;
  disabled?: never;
};

export type DropdownMenuItemLink = {
  href?: string;
  onClick?: never;
};

export type DropdownMenuItemButton = {
  onClick?: () => void;
  href?: never;
};

type DropdownMenuItem =
  | ((DropdownMenuItemLink | DropdownMenuItemButton) & DropdownDefault)
  | DropdownSeparator;

export type AvatarSettingsNavType = DropdownMenuItem;
