import { cn } from "@/lib/utils";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
    return (
        <div
            className={cn(
                "bg-card border border-border rounded-xl p-6 shadow-sm transition-all hover:border-primary/20 hover:shadow-primary/5",
                className
            )}
            {...props}
        />
    );
}
