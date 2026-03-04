import * as React from "react"

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={`inline-flex items-center rounded-full border border-neutral-200 px-2.5 py-0.5 text-xs font-semibold text-neutral-950 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-950 focus:ring-offset-2 dark:border-neutral-800 dark:text-neutral-50 dark:focus:ring-neutral-300 ${className || ""}`}
      {...props}
    />
  )
)
Badge.displayName = "Badge"

export { Badge }
