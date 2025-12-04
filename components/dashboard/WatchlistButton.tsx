"use client";

import { Star } from "lucide-react";
import { useState, useEffect } from "react";
import { addToWatchlist, removeFromWatchlist, isInWatchlist } from "@/lib/storage";

interface WatchlistButtonProps {
    symbol: string;
}

export function WatchlistButton({ symbol }: WatchlistButtonProps) {
    const [isWatched, setIsWatched] = useState(false);

    useEffect(() => {
        setIsWatched(isInWatchlist(symbol));
    }, [symbol]);

    const toggleWatchlist = () => {
        if (isWatched) {
            removeFromWatchlist(symbol);
            setIsWatched(false);
        } else {
            addToWatchlist(symbol);
            setIsWatched(true);
        }
    };

    return (
        <button
            onClick={toggleWatchlist}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${isWatched
                    ? "bg-primary/20 text-primary hover:bg-primary/30"
                    : "bg-white/5 text-muted hover:bg-white/10 hover:text-foreground"
                }`}
        >
            <Star className={`h-4 w-4 ${isWatched ? "fill-primary" : ""}`} />
            {isWatched ? "Watching" : "Add to Watchlist"}
        </button>
    );
}
