import { Input } from "@/components/ui/input";
import { DataTable } from "../components/data-table";
import DtPagination from "../components/dt-pagination";
import { categoryColumns } from "./category-columns";

export default function CategoryTable() {
     return (
          <div className="container mx-auto py-3 space-y-2">
               <div className="flex justify-between">
                    <div>
                         <Input id="product-search" type="search" placeholder="Search..." />
                    </div>
                    <div></div>
               </div>
               <DataTable columns={categoryColumns} data={[]} />
               <DtPagination
                    pagination={{ rowsPerPage: 10, hasPrevPage: false, hasNextPage: false, currentPage: 1 }}
                    onNextPage={() => { }}
                    onPrevPage={() => { }}
               />
          </div>
     )
}
