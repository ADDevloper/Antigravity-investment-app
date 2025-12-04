"use client";

import { PortfolioPanel } from "@/components/dashboard/PortfolioPanel";
import { WatchlistPanel } from "@/components/dashboard/WatchlistPanel";

export default function PortfolioPage() {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold tracking-tight">My Portfolio</h1>
                <p className="mt-2 text-muted">Track your investments and watchlist</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <PortfolioPanel />
                <WatchlistPanel />
            </div>
        </div>
    );
}
