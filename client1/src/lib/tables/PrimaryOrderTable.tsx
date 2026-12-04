import type { ColumnDef } from "@tanstack/react-table";
import type { PrimaryOrder } from "../../types/types";

export const columns: ColumnDef<PrimaryOrder>[] = [
    {
        accessorKey: "id",
        header: "ID"
    },
    {
        accessorKey: "distributor",
        header: "Distributor",
        cell: ({ row }) => {
            const distributorName = row.original.distributor.name
            // const distributorPhone = row.original.distributor.phone
            // const distributorEmail = row.original.distributor.email

            return <div>{distributorName}</div>
        }
    },
    {
        accessorKey: "items",
        header: "Order Items",
        cell: ({ row }) => {
            const items = row.original.orderItems || [];

            const fullText = items.map((item) => (
                <li className="list-none">
                    {item.product.name} (x{item.quantity})
                </li>
            ));

            return <span>{fullText}</span>;
        },
    },
    {
        accessorKey: "totalPrice",
        header: "Total Price",
        cell: ({ row }) => {
            const items = row.original.orderItems
            const price = items.reduce((total, item) =>
                total + item.product.price * item.quantity, 0
            )

            return <span>₹{price}</span>
        }
    },
    {
        accessorKey: "createdAt",
        header: "created At",
        cell: ({ getValue }) => new Date(getValue<string>()).toLocaleDateString()
    }
]