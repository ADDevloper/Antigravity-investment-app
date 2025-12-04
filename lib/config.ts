// API Configuration
// For production, use environment variables
// For demo, we'll use free tier APIs with rate limits

export const API_CONFIG = {
    // Finnhub API (Free tier: 60 calls/minute)
    FINNHUB_API_KEY: process.env.NEXT_PUBLIC_FINNHUB_API_KEY || 'demo',
    FINNHUB_BASE_URL: 'https://finnhub.io/api/v1',

    // Alpha Vantage (Free tier: 25 calls/day)
    ALPHA_VANTAGE_API_KEY: process.env.NEXT_PUBLIC_ALPHA_VANTAGE_API_KEY || 'demo',
    ALPHA_VANTAGE_BASE_URL: 'https://www.alphavantage.co/query',

    // Fallback to mock data if API fails
    USE_MOCK_DATA: true,
};
