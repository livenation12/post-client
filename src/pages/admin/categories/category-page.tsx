import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import { CategoryCreateDialog } from "./category-create-dialog";
import CategoryTable from "./category-table";

export default function CategoryPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <>
      <div>
        <header className="page-header">
          <h1 className="page-title">Categories</h1>
          <div>
            <Button onClick={() => setIsDialogOpen(true)}><Plus /> Add Category</Button>
          </div>
        </header>
        <CategoryTable />
      </div>
      <CategoryCreateDialog isOpen={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  )
}
