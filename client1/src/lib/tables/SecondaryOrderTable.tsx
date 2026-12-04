import type { ColumnDef } from "@tanstack/react-table";
import type { SecondaryOrder } from "../../types/types";

export const columns: ColumnDef<SecondaryOrder>[] = [
    {
        accessorKey: "id",
        header: "ID"
    },
    {
        accessorKey: "customer",
        header: "Customer",
        cell: ({ row }) => {
            const customerName = row.original.customer.name
            // const distributorPhone = row.original.distributor.phone
            // const distributorEmail = row.original.distributor.email

            return <div>{customerName}</div>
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
        header: "Created At",
        cell: ({ getValue }) => new Date(getValue<string>()).toLocaleDateString()
    }
]