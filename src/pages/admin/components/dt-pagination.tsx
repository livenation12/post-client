import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field"
import {
     Pagination,
     PaginationContent,
     PaginationItem,
     PaginationLink,
     PaginationNext,
     PaginationPrevious,
} from "@/components/ui/pagination"
import {
     Select,
     SelectContent,
     SelectGroup,
     SelectItem,
     SelectTrigger,
     SelectValue,
} from "@/components/ui/select"

type Pagination = {
     rowsPerPage: number;
     hasPrevPage: boolean;
     hasNextPage: boolean;
     currentPage?: number;
}
type PaginationProps = {
     pagination: Pagination;
     onNextPage: () => void;
     onPrevPage: () => void;
}


export default function DtPagination({ pagination: props, onNextPage, onPrevPage }: PaginationProps) {
     return (
          <div className="flex items-center justify-between gap-4">
               <Field orientation="horizontal" className="w-fit">
                    <FieldLabel htmlFor="select-rows-per-page">Rows per page</FieldLabel>
                    <Select defaultValue="10">
                         <SelectTrigger className="w-20" id="select-rows-per-page">
                              <SelectValue />
                         </SelectTrigger>
                         <SelectContent align="start">
                              <SelectGroup>
                                   <SelectItem value="10">10</SelectItem>
                                   <SelectItem value="25">25</SelectItem>
                                   <SelectItem value="50">50</SelectItem>
                                   <SelectItem value="100">100</SelectItem>
                              </SelectGroup>
                         </SelectContent>
                    </Select>
               </Field>
               <Pagination className="mx-0 w-auto">
                    <PaginationContent>
                         <PaginationItem>
                              <Button variant="ghost" disabled={!props.hasPrevPage}>
                                   <PaginationPrevious onClick={onPrevPage} />
                              </Button>
                         </PaginationItem>
                         <PaginationItem>
                              <PaginationLink>{props.currentPage || 1}</PaginationLink>
                         </PaginationItem>
                         <PaginationItem>
                              <Button variant="ghost" disabled={!props.hasNextPage}>
                                   <PaginationNext onClick={onNextPage} />
                              </Button>
                         </PaginationItem>
                    </PaginationContent>
               </Pagination>
          </div>
     )
}
