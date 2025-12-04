import { Card } from "@/components/ui/Card";
import { NEWS } from "@/lib/mockData";
import Image from "next/image";

export default function NewsPage() {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-8">
            <div className="mb-8">
                <h1 className="text-4xl font-bold tracking-tight">Market News</h1>
                <p className="mt-2 text-muted">Stay updated with the latest financial news</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {NEWS.map((item) => (
                    <Card key={item.id} className="group cursor-pointer overflow-hidden p-0 hover:border-primary/50">
                        <div className="relative h-48 w-full overflow-hidden">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="absolute bottom-3 left-3">
                                <span className="rounded-full bg-primary/20 px-2 py-1 text-xs font-medium text-primary backdrop-blur-sm">
                                    {item.source}
                                </span>
                            </div>
                        </div>
                        <div className="p-4">
                            <h4 className="line-clamp-3 text-base font-medium text-foreground group-hover:text-primary">
                                {item.title}
                            </h4>
                            <p className="mt-2 text-xs text-muted">{item.time}</p>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
