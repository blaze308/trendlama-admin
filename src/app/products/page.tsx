import { Product, columns } from "./columns";
import { DataTable } from "./data-table";
import productsData from "@/data/products.json";

const getData = async (): Promise<Product[]> => {
  // Use the real data synced from client
  return (productsData as any).products as Product[];
};

const ProductsPage = async () => {
  const data = await getData();
  return (
    <div className="p-4">
      <div className="mb-8 px-4 py-3 bg-secondary/50 rounded-xl border border-border flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Product Catalog</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Manage your store's inventory and details.</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold px-2.5 py-1 bg-primary/10 text-primary rounded-full">
            {data.length} Products Total
          </span>
        </div>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
};

export default ProductsPage;
