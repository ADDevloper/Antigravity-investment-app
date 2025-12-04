import { API_CONFIG } from './config';
import { STOCKS, NEWS } from './mockData';

export interface StockQuote {
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    high: number;
    low: number;
    open: number;
    volume: number;
    timestamp: number;
}

export interface StockHistory {
    time: string;
    price: number;
}

export interface NewsItem {
    id: number;
    source: string;
    title: string;
    time: string;
    image: string;
    url?: string;
}

// Fetch real-time stock quote
export async function fetchStockQuote(symbol: string): Promise<StockQuote | null> {
    if (API_CONFIG.USE_MOCK_DATA) {
        return getMockStockQuote(symbol);
    }

    try {
        const response = await fetch(
            `${API_CONFIG.FINNHUB_BASE_URL}/quote?symbol=${symbol}&token=${API_CONFIG.FINNHUB_API_KEY}`
        );

        if (!response.ok) throw new Error('API request failed');

        const data = await response.json();

        // Get company profile for name
        const profileResponse = await fetch(
            `${API_CONFIG.FINNHUB_BASE_URL}/stock/profile2?symbol=${symbol}&token=${API_CONFIG.FINNHUB_API_KEY}`
        );
        const profile = await profileResponse.json();

        return {
            symbol: symbol,
            name: profile.name || symbol,
            price: data.c || 0,
            change: data.d || 0,
            changePercent: data.dp || 0,
            high: data.h || 0,
            low: data.l || 0,
            open: data.o || 0,
            volume: 0,
            timestamp: Date.now(),
        };
    } catch (error) {
        console.error('Error fetching stock quote:', error);
        return getMockStockQuote(symbol);
    }
}

// Fetch intraday stock history
export async function fetchStockHistory(symbol: string): Promise<StockHistory[]> {
    if (API_CONFIG.USE_MOCK_DATA) {
        return getMockStockHistory(symbol);
    }

    try {
        // Use Alpha Vantage for intraday data
        const response = await fetch(
            `${API_CONFIG.ALPHA_VANTAGE_BASE_URL}?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=5min&apikey=${API_CONFIG.ALPHA_VANTAGE_API_KEY}`
        );

        if (!response.ok) throw new Error('API request failed');

        const data = await response.json();
        const timeSeries = data['Time Series (5min)'];

        if (!timeSeries) {
            return getMockStockHistory(symbol);
        }

        const history: StockHistory[] = [];
        const entries = Object.entries(timeSeries).slice(0, 20).reverse();

        entries.forEach(([time, values]: [string, any]) => {
            const date = new Date(time);
            history.push({
                time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                price: parseFloat(values['4. close']),
            });
        });

        return history;
    } catch (error) {
        console.error('Error fetching stock history:', error);
        return getMockStockHistory(symbol);
    }
}

// Fetch stock news
export async function fetchStockNews(symbol: string): Promise<NewsItem[]> {
    if (API_CONFIG.USE_MOCK_DATA) {
        return NEWS;
    }

    try {
        const today = new Date();
        const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

        const response = await fetch(
            `${API_CONFIG.FINNHUB_BASE_URL}/company-news?symbol=${symbol}&from=${lastWeek.toISOString().split('T')[0]}&to=${today.toISOString().split('T')[0]}&token=${API_CONFIG.FINNHUB_API_KEY}`
        );

        if (!response.ok) throw new Error('API request failed');

        const data = await response.json();

        return data.slice(0, 4).map((item: any, index: number) => ({
            id: index + 1,
            source: item.source || 'News',
            title: item.headline,
            time: getRelativeTime(item.datetime * 1000),
            image: item.image || 'https://images.unsplash.com/photo-1611974765270-ca1258634369?w=800&auto=format&fit=crop&q=60',
            url: item.url,
        }));
    } catch (error) {
        console.error('Error fetching stock news:', error);
        return NEWS;
    }
}

// Helper: Get mock stock quote
function getMockStockQuote(symbol: string): StockQuote | null {
    const stock = STOCKS[symbol as keyof typeof STOCKS];
    if (!stock) return null;

    return {
        symbol: stock.symbol,
        name: stock.name,
        price: stock.price,
        change: stock.change,
        changePercent: stock.changePercent,
        high: stock.price * 1.02,
        low: stock.price * 0.98,
        open: stock.history[0].price,
        volume: 2400000,
        timestamp: Date.now(),
    };
}

// Helper: Get mock stock history
function getMockStockHistory(symbol: string): StockHistory[] {
    const stock = STOCKS[symbol as keyof typeof STOCKS];
    return stock ? stock.history : [];
}

// Helper: Convert timestamp to relative time
function getRelativeTime(timestamp: number): string {
    const now = Date.now();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
}
