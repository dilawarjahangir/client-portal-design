import { cn } from "../ui/utils";

interface StatusBadgeProps {
  status: "success" | "warning" | "error" | "info" | "pending" | "draft" | "scheduled" | "published" | "active" | "inactive";
  children: React.ReactNode;
}

export function StatusBadge({ status, children }: StatusBadgeProps) {
  const variants = {
    success: "bg-green-100 text-green-800 border-green-200",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
    error: "bg-red-100 text-red-800 border-red-200",
    info: "bg-blue-100 text-blue-800 border-blue-200",
    pending: "bg-orange-100 text-orange-800 border-orange-200",
    draft: "bg-gray-100 text-gray-800 border-gray-200",
    scheduled: "bg-purple-100 text-purple-800 border-purple-200",
    published: "bg-green-100 text-green-800 border-green-200",
    active: "bg-green-100 text-green-800 border-green-200",
    inactive: "bg-gray-100 text-gray-800 border-gray-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variants[status]
      )}
    >
      {children}
    </span>
  );
}
