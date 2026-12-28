// Adapted from shadcn/ui's New York badge.
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
const badge = cva(
  "inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium whitespace-nowrap",
);
export function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="badge" className={cn(badge(), className)} {...props} />
  );
}
