"use client";

import { X, User, TrendingUp, Wallet, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { getPortfolio } from "@/lib/storage";
import { fetchStockQuote } from "@/lib/stockApi";

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
    const [stats, setStats] = useState({
        totalValue: 0,
        totalGain: 0,
        totalGainPercent: 0,
    });

    useEffect(() => {
        if (isOpen) {
            calculateStats();
        }
    }, [isOpen]);

    const calculateStats = async () => {
        const portfolio = getPortfolio();
        let totalValue = 0;
        let totalCost = 0;

        for (const item of portfolio) {
            const quote = await fetchStockQuote(item.symbol);
            if (quote) {
                totalValue += quote.price * item.shares;
                totalCost += item.buyPrice * item.shares;
            }
        }

        const totalGain = totalValue - totalCost;
        const totalGainPercent = totalCost > 0 ? (totalGain / totalCost) * 100 : 0;

        setStats({ totalValue, totalGain, totalGainPercent });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="relative w-full max-w-md rounded-xl border border-border bg-background p-6 shadow-2xl">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Profile</h2>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 hover:bg-white/5 transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* User Info */}
                <div className="mb-6 flex items-center gap-4 rounded-lg border border-border bg-card p-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                        <User className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Demo User</h3>
                        <p className="text-sm text-muted">demo@geminiinvest.com</p>
                    </div>
                </div>

                {/* Portfolio Stats */}
                <div className="mb-6 space-y-3">
                    <h3 className="text-sm font-medium text-muted">Portfolio Overview</h3>

                    <div className="rounded-lg border border-border bg-card p-4">
                        <div className="flex items-center gap-2 text-muted">
                            <Wallet className="h-4 w-4" />
                            <span className="text-xs">Total Value</span>
                        </div>
                        <p className="mt-1 text-2xl font-bold">
                            ${stats.totalValue.toFixed(2)}
                        </p>
                    </div>

                    <div className="rounded-lg border border-border bg-card p-4">
                        <div className="flex items-center gap-2 text-muted">
                            <TrendingUp className="h-4 w-4" />
                            <span className="text-xs">Total Gain/Loss</span>
                        </div>
                        <p
                            className={`mt-1 text-2xl font-bold ${stats.totalGain >= 0 ? "text-green-500" : "text-red-500"
                                }`}
                        >
                            {stats.totalGain >= 0 ? "+" : ""}${stats.totalGain.toFixed(2)}
                            <span className="ml-2 text-sm">
                                ({stats.totalGainPercent.toFixed(2)}%)
                            </span>
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                    <button className="flex w-full items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm hover:bg-white/5 transition-colors">
                        <User className="h-4 w-4 text-muted" />
                        <span>Edit Profile</span>
                    </button>

                    <button className="flex w-full items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500 hover:bg-red-500/20 transition-colors">
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
