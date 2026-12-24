import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "aria-invalid:border-destructive h-12 w-full min-w-0 border-ink rounded-none border bg-white px-4 text-base outline-offset-2",
        className,
      )}
      {...props}
    />
  );
}
