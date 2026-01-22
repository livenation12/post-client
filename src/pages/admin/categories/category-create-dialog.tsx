import { Button } from "@/components/ui/button"
import {
     Dialog,
     DialogClose,
     DialogContent,
     DialogDescription,
     DialogFooter,
     DialogHeader,
     DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import useFetch from "@/hooks/use-fetch"
import { createCategory } from "@/services/category.service"
import type { Dialog as DialogType } from "@/types/dialog.type"
import { useState, type FormEvent } from "react"

type CategoryFormData = {
     name: string;
     sku: string;
     costPrice: string;
     sellingPrice: string;
     stockQuantity: string;
     image: File | null;
}

const initialFormData: CategoryFormData = {
     name: "",
     sku: "",
     costPrice: "",
     sellingPrice: "",
     stockQuantity: "",
     image: null,
}

export function CategoryCreateDialog(props: DialogType) {
     const [product, setProduct] = useState<CategoryFormData>(initialFormData);
     const { execute } = useFetch(createCategory);
     const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          const formData = new FormData();
          Object.entries(product).forEach(([key, value]) => {
               if (value !== null) {
                    formData.append(key, value);
               }
          });

     }

     const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          const { name, value } = e.target;
          if (e.target instanceof HTMLInputElement && e.target.type === "file") {
               setProduct({
                    ...product,
                    [name]: e.target.files ? e.target.files[0] : null,
               });
          } else {
               setProduct({
                    ...product,
                    [name]: value,
               });
          }
     }
     return (
          <Dialog open={props.isOpen} onOpenChange={props.onOpenChange}>
               <form onSubmit={handleSubmit}>
                    <DialogContent className="sm:max-w-106.25">
                         <DialogHeader>
                              <DialogTitle>Add product</DialogTitle>
                              <DialogDescription>
                                   Fill in the form below to add a new product category.
                              </DialogDescription>
                         </DialogHeader>
                         <div className="grid gap-4">
                              <div className="grid gap-3">
                                   <Label htmlFor="name">Name</Label>
                                   <Input onChange={handleChange} id="name" name="name" />
                              </div>

                              <div className="grid gap-3">
                                   <Label htmlFor="description">Description</Label>
                                   <Textarea onChange={handleChange} id="description" name="description" />
                              </div>
                              <div className="grid gap-3">
                                   <Label htmlFor="image">Image</Label>
                                   <Input onChange={handleChange} id="image" name="image" type="file" />
                              </div>
                         </div>
                         <DialogFooter>
                              <DialogClose asChild>
                                   <Button variant="outline">Cancel</Button>
                              </DialogClose>
                              <Button type="submit">Save category</Button>
                         </DialogFooter>
                    </DialogContent>
               </form>
          </Dialog>
     )
}
