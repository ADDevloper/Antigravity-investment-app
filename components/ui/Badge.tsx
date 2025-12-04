import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: "default" | "success" | "danger" | "warning";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
    const variants = {
        default: "bg-white/10 text-foreground",
        success: "bg-green-500/10 text-green-500 border border-green-500/20",
        danger: "bg-red-500/10 text-red-500 border border-red-500/20",
        warning: "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20",
    };

    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
                variants[variant],
                className
            )}
            {...props}
        />
    );
}
