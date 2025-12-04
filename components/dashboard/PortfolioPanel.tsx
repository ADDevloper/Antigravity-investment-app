"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Plus, X, TrendingUp, TrendingDown } from "lucide-react";
import { useEffect, useState } from "react";
import {
    getPortfolio,
    addToPortfolio,
    removeFromPortfolio,
    updatePortfolioShares,
    type PortfolioItem,
} from "@/lib/storage";
import { fetchStockQuote, type StockQuote } from "@/lib/stockApi";

export function PortfolioPanel() {
    const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
    const [quotes, setQuotes] = useState<Record<string, StockQuote>>({});
    const [showAddForm, setShowAddForm] = useState(false);
    const [formData, setFormData] = useState({ symbol: "", shares: "", price: "" });

    useEffect(() => {
        loadPortfolio();
        const interval = setInterval(loadPortfolio, 30000); // Refresh every 30s
        return () => clearInterval(interval);
    }, []);

    const loadPortfolio = async () => {
        const items = getPortfolio();
        setPortfolio(items);

        // Fetch current quotes
        const newQuotes: Record<string, StockQuote> = {};
        for (const item of items) {
            const quote = await fetchStockQuote(item.symbol);
            if (quote) {
                newQuotes[item.symbol] = quote;
            }
        }
        setQuotes(newQuotes);
    };

    const handleAdd = () => {
        const { symbol, shares, price } = formData;
        if (symbol && shares && price) {
            addToPortfolio(symbol.toUpperCase(), parseFloat(shares), parseFloat(price));
            setFormData({ symbol: "", shares: "", price: "" });
            setShowAddForm(false);
            loadPortfolio();
        }
    };

    const handleRemove = (symbol: string) => {
        removeFromPortfolio(symbol);
        loadPortfolio();
    };

    const calculateTotals = () => {
        let totalValue = 0;
        let totalCost = 0;

        portfolio.forEach((item) => {
            const quote = quotes[item.symbol];
            if (quote) {
                totalValue += quote.price * item.shares;
                totalCost += item.buyPrice * item.shares;
            }
        });

        const totalGain = totalValue - totalCost;
        const totalGainPercent = totalCost > 0 ? (totalGain / totalCost) * 100 : 0;

        return { totalValue, totalCost, totalGain, totalGainPercent };
    };

    const totals = calculateTotals();

    return (
        <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Portfolio</h3>
                <Button
                    size="sm"
                    variant="primary"
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    <Plus className="h-4 w-4" />
                    Add Position
                </Button>
            </div>

            {showAddForm && (
                <div className="mb-4 space-y-3 rounded-lg border border-border bg-background p-4">
                    <Input
                        placeholder="Symbol (e.g., AAPL)"
                        value={formData.symbol}
                        onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                    />
                    <Input
                        type="number"
                        placeholder="Shares"
                        value={formData.shares}
                        onChange={(e) => setFormData({ ...formData, shares: e.target.value })}
                    />
                    <Input
                        type="number"
                        placeholder="Buy Price"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                    <div className="flex gap-2">
                        <Button variant="primary" onClick={handleAdd} className="flex-1">
                            Add
                        </Button>
                        <Button
                            variant="ghost"
                            onClick={() => setShowAddForm(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                    </div>
                </div>
            )}

            {portfolio.length > 0 && (
                <div className="mb-4 rounded-lg border border-primary/20 bg-primary/5 p-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-xs text-muted">Total Value</p>
                            <p className="text-xl font-bold">${totals.totalValue.toFixed(2)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted">Total Gain/Loss</p>
                            <p
                                className={`text-xl font-bold ${totals.totalGain >= 0 ? "text-green-500" : "text-red-500"
                                    }`}
                            >
                                {totals.totalGain >= 0 ? "+" : ""}${totals.totalGain.toFixed(2)}
                                <span className="ml-2 text-sm">
                                    ({totals.totalGainPercent.toFixed(2)}%)
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {portfolio.length === 0 ? (
                <p className="text-sm text-muted">
                    Add stocks to your portfolio to track performance.
                </p>
            ) : (
                <div className="space-y-3">
                    {portfolio.map((item) => {
                        const quote = quotes[item.symbol];
                        const currentValue = quote ? quote.price * item.shares : 0;
                        const costBasis = item.buyPrice * item.shares;
                        const gain = currentValue - costBasis;
                        const gainPercent = (gain / costBasis) * 100;
                        const isPositive = gain >= 0;

                        return (
                            <div
                                key={item.symbol}
                                className="group rounded-lg border border-border bg-background p-3 transition-all hover:border-primary/30"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold text-foreground">
                                                {item.symbol}
                                            </span>
                                            <span className="text-xs text-muted">
                                                {item.shares} shares
                                            </span>
                                        </div>
                                        {quote && (
                                            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                                                <div>
                                                    <p className="text-muted">Current</p>
                                                    <p className="font-mono">${quote.price.toFixed(2)}</p>
                                                </div>
                                                <div>
                                                    <p className="text-muted">Avg Cost</p>
                                                    <p className="font-mono">${item.buyPrice.toFixed(2)}</p>
                                                </div>
                                                <div>
                                                    <p className="text-muted">Value</p>
                                                    <p className="font-mono">${currentValue.toFixed(2)}</p>
                                                </div>
                                                <div>
                                                    <p className="text-muted">Gain/Loss</p>
                                                    <p
                                                        className={`flex items-center gap-1 font-mono ${isPositive ? "text-green-500" : "text-red-500"
                                                            }`}
                                                    >
                                                        {isPositive ? (
                                                            <TrendingUp className="h-3 w-3" />
                                                        ) : (
                                                            <TrendingDown className="h-3 w-3" />
                                                        )}
                                                        {isPositive ? "+" : ""}${gain.toFixed(2)}
                                                        <span className="text-[10px]">
                                                            ({gainPercent.toFixed(1)}%)
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => handleRemove(item.symbol)}
                                        className="rounded-lg p-1 text-muted opacity-0 transition-all hover:bg-red-500/10 hover:text-red-500 group-hover:opacity-100"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </Card>
    );
}
