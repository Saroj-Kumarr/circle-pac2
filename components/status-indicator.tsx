import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "success" | "warning" | "error" | "info";
  text: string;
  className?: string;
}

export function StatusIndicator({
  status,
  text,
  className,
}: StatusIndicatorProps) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          status === "success" && "bg-green-500",
          status === "warning" && "bg-[#4CAF50]",
          status === "error" && "bg-red-500",
          status === "info" && "bg-[#66BB6A]"
        )}
      />
      <span
        className={cn(
          "text-xs font-medium",
          status === "success" && "text-green-700",
          status === "warning" && "text-[#4CAF50]",
          status === "error" && "text-red-700",
          status === "info" && "text-[#388E3C]"
        )}
      >
        {text}
      </span>
    </div>
  );
}
