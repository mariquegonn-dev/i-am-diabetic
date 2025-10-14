/* eslint-disable @next/next/no-img-element */
import { UserRound } from "lucide-react";
import type { ClassNameValue } from "tailwind-merge";
import { cn } from "@/lib/utils";

type AvatarProps = {
  src?: string;
  className?: ClassNameValue;
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "full";
};

export const Avatar = ({ src, className, rounded }: AvatarProps) => {
  return (
    <div
      className={cn(
        "flex size-10 cursor-pointer items-center justify-center rounded-xl border !p-0",
        className,
        rounded === "none" && "rounded-none",
        rounded === "sm" && "rounded-sm",
        rounded === "md" && "rounded-md",
        rounded === "lg" && "rounded-lg",
        rounded === "xl" && "rounded-xl",
        rounded === "full" && "rounded-full"
      )}
    >
      {!src ? (
        <UserRound size={16} />
      ) : (
        <img
          src={src || "/avatar.webp"}
          alt={"Avatar"}
          className={cn(
            "rounded-xl object-cover",
            rounded === "none" && "rounded-none",
            rounded === "sm" && "rounded-sm",
            rounded === "md" && "rounded-md",
            rounded === "lg" && "rounded-lg",
            rounded === "xl" && "rounded-xl",
            rounded === "full" && "rounded-full"
          )}
        />
      )}
    </div>
  );
};
