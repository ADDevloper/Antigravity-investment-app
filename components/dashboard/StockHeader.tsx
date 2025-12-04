import { Badge } from "@/components/ui/Badge";
import { ArrowDown, ArrowUp } from "lucide-react";

interface StockHeaderProps {
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
}

export function StockHeader({ symbol, name, price, change, changePercent }: StockHeaderProps) {
    const isPositive = change >= 0;

    return (
        <div className="mb-8 flex items-end justify-between">
            <div>
                <div className="flex items-center gap-3">
                    <h1 className="text-4xl font-bold text-foreground">{symbol}</h1>
                    <Badge variant="default" className="text-sm">
                        {name}
                    </Badge>
                </div>
                <div className="mt-2 flex items-center gap-4">
                    <span className="text-3xl font-semibold text-foreground">
                        ${price.toFixed(2)}
                    </span>
                    <Badge
                        variant={isPositive ? "success" : "danger"}
                        className="flex items-center gap-1 px-2 py-1 text-sm"
                    >
                        {isPositive ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                        {Math.abs(change).toFixed(2)} ({Math.abs(changePercent).toFixed(2)}%)
                    </Badge>
                </div>
            </div>
            <div className="text-right">
                <p className="text-sm text-muted">Market Open</p>
                <p className="text-xs text-muted/50">Live Data</p>
            </div>
        </div>
    );
}
