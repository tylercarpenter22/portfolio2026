import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-mono text-xs px-2 py-0.5 rounded",
        {
          "bg-muted text-muted-foreground": variant === "default",
          "border border-border text-muted-foreground": variant === "outline",
        },
        className,
      )}
      {...props}
    />
  );
}
