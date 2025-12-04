"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function StockSearch() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [value, setValue] = useState(searchParams.get("ticker") || "");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (value.trim()) {
            router.push(`/?ticker=${value.toUpperCase()}`);
        }
    };

    return (
        <form onSubmit={handleSearch} className="w-full max-w-md">
            <Input
                icon={<Search className="h-4 w-4" />}
                placeholder="Search stocks (e.g. AAPL, TSLA)..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="bg-card/50 backdrop-blur-sm border-white/5 focus:border-primary/50"
            />
        </form>
    );
}
