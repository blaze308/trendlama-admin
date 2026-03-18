"use client";
import { DataTable } from "../users/data-table";
import { ColumnDef } from "@tanstack/react-table";
import categoriesData from "@/data/categories.json";

export type Category = {
  id: string;
  name: string;
  productCount: number;
};

export const columns: ColumnDef<Category>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <div className="capitalize">{row.getValue("name")}</div>,
  },
  {
    accessorKey: "productCount",
    header: "Product Count",
  },
];

const CategoriesPage = () => {
  return (
    <div className="p-4">
      <div className="mb-8 px-4 py-3 bg-secondary/50 rounded-xl border border-border flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">Categories</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Manage your product categories and inventory counts.</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold px-2.5 py-1 bg-primary/10 text-primary rounded-full">
            {categoriesData.length} Categories Total
          </span>
        </div>
      </div>
      <DataTable columns={columns} data={categoriesData} />
    </div>
  );
};

export default CategoriesPage;
