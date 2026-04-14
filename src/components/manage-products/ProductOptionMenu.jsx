import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,} from "@/components/ui/dropdown-menu";
import {MoreHorizontal, Pencil, Trash2} from "lucide-react";

export const ProductOptionMenu = ({product, onEdit, onDelete}) =>
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <button className="size-8 flex items-center justify-center rounded-full   bg-gray-100 text-gray-400">
                <MoreHorizontal size={18}/>
            </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(product)}>
                <Pencil size={12}/> Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDelete(product)}   className="text-red-500 focus:bg-red-300 focus:text-red-600">
                <Trash2 size={12} className={'text-inherit'} /> Delete
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>

