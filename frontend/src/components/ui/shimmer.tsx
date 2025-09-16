import { cn } from "@/lib/utils"

interface ShimmerProps {
  className?: string
  lines?: number
}

export function Shimmer({ className, lines = 3 }: ShimmerProps) {
  return (
    <div className={cn("animate-pulse space-y-3", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-4 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 rounded",
            i === lines - 1 && "w-4/5"
          )}
          style={{
            width: `${Math.random() * (100 - 50) + 50}%`
          }}
        />
      ))}
    </div>
  )
}