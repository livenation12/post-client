import { Input } from "@/components/ui/input";
import { DataTable } from "../components/data-table";
import { productColumns } from "./product-columns";
import DtPagination from "../components/dt-pagination";

export default function ProductTable() {
     return (
          <div className="container mx-auto py-3 space-y-2">
               <div className="flex justify-between">
                    <div>
                         <Input id="product-search" type="search" placeholder="Search..." />
                    </div>
                    <div></div>
               </div>
               <DataTable columns={productColumns} data={[]} />
               <DtPagination
                    pagination={{ rowsPerPage: 10, hasPrevPage: false, hasNextPage: false, currentPage: 1 }}
                    onNextPage={() => { }}
                    onPrevPage={() => { }}
               />
          </div>
     )
}
