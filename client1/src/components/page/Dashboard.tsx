import SimpleLineChart from "../ui/utils/LineChart";
import { useGetCustomersQuery } from "./Customer";
import { useGetDistributorsQuery } from "./Distributors";
import { useGetPrimaryOrdersQuery } from "./Orders/PrimaryOrders";
import { useGetSecondaryOrdersQuery } from "./Orders/SecondaryOrders";
import { useGetProductsQuery } from "./Product"
import { useGetSalesmenQuery } from "./Salesman";

export default function Dashboard() {
    const { data: productResponse } = useGetProductsQuery();
    const { data: salesmanResponse } = useGetSalesmenQuery();
    const { data: distibutorResponse } = useGetDistributorsQuery();
    const { data: customerResponse } = useGetCustomersQuery();
    const { data: primaryOrderResponse } = useGetPrimaryOrdersQuery();
    const { data: secondaryOrderResponse } = useGetSecondaryOrdersQuery();

    const products = productResponse?.data ?? [];
    const salesmen = salesmanResponse?.data ?? [];
    const distributors = distibutorResponse?.data ?? [];
    const customers = customerResponse?.data ?? [];
    const primaryOrders = primaryOrderResponse?.data ?? [];
    const secondaryOrders = secondaryOrderResponse?.data ?? [];


    const orders = primaryOrders.length + secondaryOrders.length

    return (
        <div className="p-4 w-full">
            <div className="p-4 flex gap-3 justify-between">
                <div className="bg-white flex flex-col gap-1 p-4 py-2 rounded-xl">
                    <span className="text-sm text-gray-500">Total Customers</span>
                    <span className="text-2xl font-bold">{customers.length}</span>
                    <span className="text-xs text-emerald-600"></span>
                </div>
                <div className="bg-white flex flex-col gap-1 p-4 py-2 rounded-xl">
                    <span className="text-sm text-gray-500">Total Orders</span>
                    <span className="text-2xl font-bold">{orders}</span>
                </div>
                <div className="bg-white flex flex-col gap-1 p-4 py-2 rounded-xl">
                    <span className="text-sm text-gray-500">Total Distributors</span>
                    <span className="text-2xl font-bold">{distributors.length}</span>
                </div>
                <div className="bg-white flex flex-col gap-1 p-4 py-2 rounded-xl">
                    <span className="text-sm text-gray-500">Total Salesman</span>
                    <span className="text-2xl font-bold">{salesmen.length}</span>
                </div>
                <div className="bg-white flex flex-col gap-1 p-4 py-2 rounded-xl">
                    <span className="text-sm text-gray-500">Total Products</span>
                    <span className="text-2xl font-bold">{products.length}</span>
                </div>
            </div>
            <div className="mt-3 bg-white rounded-xl">
                <SimpleLineChart />
            </div>

        </div>
    )
}