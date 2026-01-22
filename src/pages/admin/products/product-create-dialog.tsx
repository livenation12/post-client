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
import type { Dialog as DialogType } from "@/types/dialog.type"
import { useState, type FormEvent } from "react"

type ProductFormData = {
     name: string;
     sku: string;
     costPrice: string;
     sellingPrice: string;
     stockQuantity: string;
     image: File | null;
}

const initialFormData: ProductFormData = {
     name: "",
     sku: "",
     costPrice: "",
     sellingPrice: "",
     stockQuantity: "",
     image: null,
}    

export function ProductCreateDialog(props: DialogType) {
     const [product, setProduct] = useState<ProductFormData>(initialFormData);
     const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          const formData = new FormData();
          Object.entries(product).forEach(([key, value]) => {
               if (value !== null) {
                    formData.append(key, value);
               }    
          });
          
     }

     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const { name, value, files } = e.target;
          if (name === "image" && files) {
               setProduct((prev) => ({ ...prev, [name]: files[0] }));
          } else {
               setProduct((prev) => ({ ...prev, [name]: value }));
          }
     }
     return (
          <Dialog open={props.isOpen} onOpenChange={props.onOpenChange}>
               <form onSubmit={handleSubmit}>
                    <DialogContent className="sm:max-w-106.25">
                         <DialogHeader>
                              <DialogTitle>Add product</DialogTitle>
                              <DialogDescription>
                                   Fill in the form below to add a new product to the inventory.
                              </DialogDescription>
                         </DialogHeader>
                         <div className="grid gap-4">
                              <div className="grid gap-3">
                                   <Label htmlFor="name">Name</Label>
                                   <Input onChange={handleChange} id="name" name="name" />
                              </div>
                              <div className="grid gap-3">
                                   <Label htmlFor="sku">SKU</Label>
                                   <Input onChange={handleChange} id="sku" name="sku" placeholder="HB-26" />
                              </div>     
                              <div className="grid gap-3">
                                   <Label htmlFor="costPrice">Cost Price</Label>
                                   <Input onChange={handleChange} id="costPrice" name="costPrice" />
                              </div>
                              <div className="grid gap-3">
                                   <Label htmlFor="sellingPrice">Selling Price</Label>
                                   <Input onChange={handleChange} id="sellingPrice" name="sellingPrice" />
                              </div>
                              <div className="grid gap-3">
                                   <Label htmlFor="stockQuantity">Stock Quantity</Label>
                                   <Input onChange={handleChange} id="stockQuantity" name="stockQuantity" />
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
                              <Button type="submit">Save product</Button>
                         </DialogFooter>
                    </DialogContent>
               </form>
          </Dialog>
     )
}
