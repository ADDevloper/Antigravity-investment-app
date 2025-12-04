// Local storage keys
const WATCHLIST_KEY = 'gemini-invest-watchlist';
const PORTFOLIO_KEY = 'gemini-invest-portfolio';

export interface WatchlistItem {
    symbol: string;
    addedAt: number;
}

export interface PortfolioItem {
    symbol: string;
    shares: number;
    buyPrice: number;
    buyDate: number;
}

// Watchlist functions
export function getWatchlist(): WatchlistItem[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(WATCHLIST_KEY);
    return data ? JSON.parse(data) : [];
}

export function addToWatchlist(symbol: string): void {
    const watchlist = getWatchlist();
    if (!watchlist.find(item => item.symbol === symbol)) {
        watchlist.push({ symbol, addedAt: Date.now() });
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    }
}

export function removeFromWatchlist(symbol: string): void {
    const watchlist = getWatchlist().filter(item => item.symbol !== symbol);
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
}

export function isInWatchlist(symbol: string): boolean {
    return getWatchlist().some(item => item.symbol === symbol);
}

// Portfolio functions
export function getPortfolio(): PortfolioItem[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(PORTFOLIO_KEY);
    return data ? JSON.parse(data) : [];
}

export function addToPortfolio(symbol: string, shares: number, buyPrice: number): void {
    const portfolio = getPortfolio();
    const existing = portfolio.find(item => item.symbol === symbol);

    if (existing) {
        // Update existing position (average price)
        const totalShares = existing.shares + shares;
        const totalCost = (existing.shares * existing.buyPrice) + (shares * buyPrice);
        existing.shares = totalShares;
        existing.buyPrice = totalCost / totalShares;
    } else {
        portfolio.push({ symbol, shares, buyPrice, buyDate: Date.now() });
    }

    localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(portfolio));
}

export function removeFromPortfolio(symbol: string): void {
    const portfolio = getPortfolio().filter(item => item.symbol !== symbol);
    localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(portfolio));
}

export function updatePortfolioShares(symbol: string, shares: number): void {
    const portfolio = getPortfolio();
    const item = portfolio.find(p => p.symbol === symbol);

    if (item) {
        if (shares <= 0) {
            removeFromPortfolio(symbol);
        } else {
            item.shares = shares;
            localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(portfolio));
        }
    }
}

export function getPortfolioItem(symbol: string): PortfolioItem | undefined {
    return getPortfolio().find(item => item.symbol === symbol);
}
