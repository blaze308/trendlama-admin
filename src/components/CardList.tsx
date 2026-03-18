import productsData from "@/data/products.json";
import paymentsData from "@/data/payments.json";
import Image from "next/image";
import { Card, CardContent, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const latestTransactions = paymentsData.slice(0, 5).map((p, i) => ({
  id: p.id,
  title: "Order Payment",
  badge: p.fullName,
  image: `https://i.pravatar.cc/150?u=${p.userId}`,
  count: p.amount * 10, // Simulating a higher count for visual impact
}));

const CardList = ({ title }: { title: string }) => {
  const products = (productsData as any).products.slice(0, 5);

  return (
    <div className="">
      <h1 className="text-lg font-medium mb-6">{title}</h1>
      <div className="flex flex-col gap-2">
        {title === "Popular Products"
          ? products.map((item: any) => (
              <Card
                key={item.id}
                className="flex flex-row items-center justify-between gap-4 p-4 hover:bg-secondary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-sm relative overflow-hidden bg-secondary">
                  <Image
                    src={item.thumbnail || item.images[0] || ""}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex-1 p-0">
                  <CardTitle className="text-sm font-semibold truncate max-w-[150px]">
                    {item.title}
                  </CardTitle>
                  <p className="text-[10px] text-muted-foreground capitalize">{item.category}</p>
                </CardContent>
                <CardFooter className="p-0 font-bold text-primary">${item.price}</CardFooter>
              </Card>
            ))
          : latestTransactions.map((item) => (
              <Card
                key={item.id}
                className="flex flex-row items-center justify-between gap-4 p-4 hover:bg-secondary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-sm relative overflow-hidden bg-secondary">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex-1 p-0">
                  <CardTitle className="text-sm font-semibold">
                    {item.title}
                  </CardTitle>
                  <Badge variant="secondary" className="text-[10px] h-4 px-1">{item.badge}</Badge>
                </CardContent>
                <CardFooter className="p-0 font-bold text-green-600">${item.count / 1000}K</CardFooter>
              </Card>
            ))}
      </div>
    </div>
  );
};

export default CardList;
