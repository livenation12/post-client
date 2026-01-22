import { type ColumnDef } from "@tanstack/react-table"

export type Category = {
     id: number;
     name: string;
     price: number;
     stock: number;
     category: string;
     image: string;
};

export const categoryColumns: ColumnDef<Category>[] = [
     {
          accessorKey: "s",
          header: "Image",
     },
     {
          accessorKey: "name",
          header: "Name",
     },
     {
          accessorKey: "description",
          header: "Description",
     },

]