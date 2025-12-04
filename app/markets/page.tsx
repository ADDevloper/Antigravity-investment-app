import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { STOCKS } from "@/lib/mockData";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function MarketsPage() {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold tracking-tight">Markets Overview</h1>
                <p className="mt-2 text-muted">Track all major stocks and market trends</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Object.values(STOCKS).map((stock) => {
                    const isPositive = stock.change >= 0;

                    return (
                        <a
                            key={stock.symbol}
                            href={`/?ticker=${stock.symbol}`}
                            className="group"
                        >
                            <Card className="p-6 transition-all hover:border-primary/50 hover:shadow-lg">
                                <div className="mb-4 flex items-start justify-between">
                                    <div>
                                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary">
                                            {stock.symbol}
                                        </h3>
                                        <p className="text-sm text-muted">{stock.name}</p>
                                    </div>
                                    <Badge variant={isPositive ? "success" : "danger"} className="flex items-center gap-1">
                                        {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                                        {Math.abs(stock.changePercent).toFixed(2)}%
                                    </Badge>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-bold">${stock.price.toFixed(2)}</span>
                                        <span className={`text-sm ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                                            {isPositive ? '+' : ''}{stock.change.toFixed(2)}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 border-t border-border pt-3 text-xs">
                                        <div>
                                            <p className="text-muted">Open</p>
                                            <p className="font-mono">${stock.history[0].price.toFixed(2)}</p>
                                        </div>
                                        <div>
                                            <p className="text-muted">High</p>
                                            <p className="font-mono">${(stock.price * 1.02).toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </a>
                    );
                })}
            </div>
        </div>
    );
}
