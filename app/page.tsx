import { NewsFeed } from "@/components/dashboard/NewsFeed";
import { PriceChart } from "@/components/dashboard/PriceChart";
import { StockHeader } from "@/components/dashboard/StockHeader";
import { StockSearch } from "@/components/dashboard/StockSearch";
import { WatchlistButton } from "@/components/dashboard/WatchlistButton";
import { WatchlistPanel } from "@/components/dashboard/WatchlistPanel";
import { PortfolioPanel } from "@/components/dashboard/PortfolioPanel";
import { fetchStockQuote, fetchStockHistory, fetchStockNews } from "@/lib/stockApi";
import { STOCKS } from "@/lib/mockData";
import { TrendingUp } from "lucide-react";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ ticker?: string }>;
}) {
  const params = await searchParams;
  const ticker = (params.ticker || "").toUpperCase();

  // Fetch real stock data if ticker is provided
  let stockQuote = null;
  let stockHistory = null;
  let stockNews = null;

  if (ticker) {
    stockQuote = await fetchStockQuote(ticker);
    if (stockQuote) {
      stockHistory = await fetchStockHistory(ticker);
      stockNews = await fetchStockNews(ticker);
    }
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      {/* Search Section */}
      <div className="mb-12 flex flex-col items-center justify-center space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
          Market Intelligence
        </h1>
        <p className="max-w-[700px] text-muted md:text-xl">
          Real-time insights for the modern investor.
        </p>
        <div className="mt-8 w-full max-w-md">
          <StockSearch />
        </div>
      </div>

      {stockQuote ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <StockHeader
              symbol={stockQuote.symbol}
              name={stockQuote.name}
              price={stockQuote.price}
              change={stockQuote.change}
              changePercent={stockQuote.changePercent}
            />
            <WatchlistButton symbol={stockQuote.symbol} />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <PriceChart data={stockHistory || []} />

              {stockNews && stockNews.length > 0 && (
                <div>
                  <h3 className="mb-4 text-xl font-semibold text-foreground">Latest News</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {stockNews.map((item) => (
                      <a
                        key={item.id}
                        href={item.url || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-xl border border-border bg-card overflow-hidden transition-all hover:border-primary/50"
                      >
                        <div className="relative h-40 w-full overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                          <div className="absolute bottom-3 left-3">
                            <span className="rounded-full bg-primary/20 px-2 py-1 text-xs font-medium text-primary backdrop-blur-sm">
                              {item.source}
                            </span>
                          </div>
                        </div>
                        <div className="p-4">
                          <h4 className="line-clamp-2 text-sm font-medium text-foreground group-hover:text-primary">
                            {item.title}
                          </h4>
                          <p className="mt-2 text-xs text-muted">{item.time}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-4 text-lg font-semibold">Market Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-muted">Open</span>
                    <span className="font-mono">${stockQuote.open.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-muted">High</span>
                    <span className="font-mono">${stockQuote.high.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-muted">Low</span>
                    <span className="font-mono">${stockQuote.low.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-muted">Volume</span>
                    <span className="font-mono">{stockQuote.volume > 0 ? `${(stockQuote.volume / 1000000).toFixed(1)}M` : 'N/A'}</span>
                  </div>
                </div>
              </div>

              <WatchlistPanel />
              <PortfolioPanel />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Trending Stocks</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {Object.values(STOCKS).map((stock) => (
                <a
                  key={stock.symbol}
                  href={`/?ticker=${stock.symbol}`}
                  className="group block rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-white/5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-foreground group-hover:text-primary">{stock.symbol}</h3>
                      <p className="text-sm text-muted">{stock.name}</p>
                    </div>
                    <div className={`text-right ${stock.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      <p className="font-mono font-medium">${stock.price}</p>
                      <p className="text-xs">{stock.change > 0 ? '+' : ''}{stock.changePercent}%</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <WatchlistPanel />
            <PortfolioPanel />
          </div>
        </div>
      )}
    </div>
  );
}
