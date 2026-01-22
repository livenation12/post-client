import { Button } from "@/components/ui/button";
import ProductTable from "./product-table";
import { Plus } from "lucide-react";
import { useState } from "react";
import { ProductCreateDialog } from "./product-create-dialog";

export default function ProductPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <>
      <div>
        <header className="page-header">
          <h1 className="page-title">Products</h1>
          <div>
            <Button onClick={() => setIsDialogOpen(true)}><Plus /> Add Product</Button>
          </div>
        </header>
        <ProductTable />
      </div>
      <ProductCreateDialog isOpen={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  )
}
