import { type ColumnDef } from "@tanstack/react-table"

export type Product = {
     id: number;
     name: string;
     price: number;
     stock: number;
     category: string;
     image: string;
};

export const productColumns: ColumnDef<Product>[] = [
     {
          accessorKey: "name",
          header: "Name",
     },
     {
          accessorKey: "price",
          header: "Price",
     },
     {
          accessorKey: "stock",
          header: "Stock",
     },
     {
          accessorKey: "category",
          header: "Category",
     },
]