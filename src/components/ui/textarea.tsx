import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "aria-invalid:border-destructive min-h-36 w-full border-ink rounded-none border bg-white px-4 py-3 text-base outline-offset-2",
        className,
      )}
      {...props}
    />
  );
}
