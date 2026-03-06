import { cn } from "../ui/utils";

interface PlatformChipProps {
  platform: "facebook" | "twitter" | "instagram" | "linkedin" | "tiktok" | "youtube";
  className?: string;
}

export function PlatformChip({ platform, className }: PlatformChipProps) {
  const variants = {
    facebook: "bg-blue-600 text-white",
    twitter: "bg-sky-500 text-white",
    instagram: "bg-gradient-to-br from-purple-600 to-pink-600 text-white",
    linkedin: "bg-blue-700 text-white",
    tiktok: "bg-black text-white",
    youtube: "bg-red-600 text-white",
  };

  const labels = {
    facebook: "FB",
    twitter: "X",
    instagram: "IG",
    linkedin: "LI",
    tiktok: "TT",
    youtube: "YT",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center px-2 py-0.5 rounded text-xs font-semibold",
        variants[platform],
        className
      )}
    >
      {labels[platform]}
    </span>
  );
}
