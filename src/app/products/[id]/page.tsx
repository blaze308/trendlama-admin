import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Progress } from "@/components/ui/progress";
import { Package, Tag, Wallet, BarChart3 } from "lucide-react";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import AddProduct from "@/components/AddProduct"; 
import Image from "next/image";
import productsData from "@/data/products.json";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

const SingleProductPage = async ({ params }: PageProps) => {
  const { id } = await params;
  const product = (productsData as any).products.find((p: any) => p.id.toString() === id);

  if (!product) {
    return notFound();
  }

  return (
    <div className="">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/products">Products</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{product.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      <div className="mt-4 flex flex-col xl:flex-row gap-8">
        {/* LEFT */}
        <div className="w-full xl:w-1/3 space-y-6">
          {/* PRODUCT IMAGE CONTAINER */}
          <div className="bg-primary-foreground p-4 rounded-lg flex flex-col items-center">
            <div className="relative w-full aspect-square mb-4 rounded-lg overflow-hidden border">
              <Image
                src={product.thumbnail || product.images[0]}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>
            <h1 className="text-xl font-semibold text-center">{product.title}</h1>
            <Badge variant="secondary" className="mt-2 capitalize">{product.category}</Badge>
          </div>
          
          {/* QUICK STATS */}
          <div className="bg-primary-foreground p-4 rounded-lg space-y-4">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Wallet size={18} className="text-muted-foreground" />
                    <span className="text-sm font-medium">Price</span>
                </div>
                <span className="font-bold text-lg">${product.price}</span>
             </div>
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Package size={18} className="text-muted-foreground" />
                    <span className="text-sm font-medium">Stock</span>
                </div>
                <Badge variant={product.stock > 10 ? "outline" : "destructive"}>{product.stock} in stock</Badge>
             </div>
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <BarChart3 size={18} className="text-muted-foreground" />
                    <span className="text-sm font-medium">Rating</span>
                </div>
                <span className="text-sm font-bold">{product.rating} / 5</span>
             </div>
          </div>
        </div>
        
        {/* RIGHT */}
        <div className="w-full xl:w-2/3 space-y-6">
          {/* INFORMATION CONTAINER */}
          <div className="bg-primary-foreground p-6 rounded-lg">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-xl font-semibold flex items-center gap-2">
                <Tag size={20} />
                Product Details
              </h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button>Edit Product</Button>
                </SheetTrigger>
                <AddProduct />
              </Sheet>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Description</h3>
                <p className="text-sm leading-relaxed">{product.description}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                   <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-muted-foreground uppercase">Brand</span>
                      <span className="text-sm">{product.brand || "N/A"}</span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-muted-foreground uppercase">SKU</span>
                      <span className="text-sm font-mono">{product.sku}</span>
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-muted-foreground uppercase">Weight</span>
                      <span className="text-sm">{product.weight} kg</span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-xs font-bold text-muted-foreground uppercase">Availability</span>
                      <span className="text-sm">{product.availabilityStatus}</span>
                   </div>
                </div>
              </div>
              
              <div className="pt-4 border-t">
                 <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4">Inventory Health</h3>
                 <div className="flex flex-col gap-2">
                    <div className="flex justify-between text-xs">
                        <span>Stock Level</span>
                        <span>{product.stock}%</span>
                    </div>
                    <Progress value={product.stock} className="h-2" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;
