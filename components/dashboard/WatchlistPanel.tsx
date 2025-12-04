"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { X, TrendingUp, TrendingDown } from "lucide-react";
import { useEffect, useState } from "react";
import { getWatchlist, removeFromWatchlist, type WatchlistItem } from "@/lib/storage";
import { fetchStockQuote, type StockQuote } from "@/lib/stockApi";
import { useRouter } from "next/navigation";

export function WatchlistPanel() {
    const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
    const [quotes, setQuotes] = useState<Record<string, StockQuote>>({});
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        loadWatchlist();
        const interval = setInterval(loadWatchlist, 30000); // Refresh every 30s
        return () => clearInterval(interval);
    }, []);

    const loadWatchlist = async () => {
        const items = getWatchlist();
        setWatchlist(items);

        // Fetch quotes for all watchlist items
        const newQuotes: Record<string, StockQuote> = {};
        for (const item of items) {
            const quote = await fetchStockQuote(item.symbol);
            if (quote) {
                newQuotes[item.symbol] = quote;
            }
        }
        setQuotes(newQuotes);
        setLoading(false);
    };

    const handleRemove = (symbol: string) => {
        removeFromWatchlist(symbol);
        loadWatchlist();
    };

    const handleClick = (symbol: string) => {
        router.push(`/?ticker=${symbol}`);
    };

    if (watchlist.length === 0) {
        return (
            <Card className="p-6">
                <h3 className="mb-2 text-lg font-semibold">Watchlist</h3>
                <p className="text-sm text-muted">
                    Add stocks to your watchlist to track them here.
                </p>
            </Card>
        );
    }

    return (
        <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Watchlist</h3>
            <div className="space-y-3">
                {watchlist.map((item) => {
                    const quote = quotes[item.symbol];
                    const isPositive = quote && quote.change >= 0;

                    return (
                        <div
                            key={item.symbol}
                            className="group flex items-center justify-between rounded-lg border border-border bg-background p-3 transition-all hover:border-primary/30 hover:bg-white/5"
                        >
                            <button
                                onClick={() => handleClick(item.symbol)}
                                className="flex flex-1 items-center gap-3"
                            >
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-foreground">
                                            {item.symbol}
                                        </span>
                                        {quote && (
                                            <span className="text-xs text-muted">{quote.name}</span>
                                        )}
                                    </div>
                                    {quote && (
                                        <div className="mt-1 flex items-center gap-2">
                                            <span className="font-mono text-sm">${quote.price.toFixed(2)}</span>
                                            <span
                                                className={`flex items-center gap-1 text-xs ${isPositive ? "text-green-500" : "text-red-500"
                                                    }`}
                                            >
                                                {isPositive ? (
                                                    <TrendingUp className="h-3 w-3" />
                                                ) : (
                                                    <TrendingDown className="h-3 w-3" />
                                                )}
                                                {Math.abs(quote.changePercent).toFixed(2)}%
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </button>
                            <button
                                onClick={() => handleRemove(item.symbol)}
                                className="rounded-lg p-1 text-muted opacity-0 transition-all hover:bg-red-500/10 hover:text-red-500 group-hover:opacity-100"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
}
