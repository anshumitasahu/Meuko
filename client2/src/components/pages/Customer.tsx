import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import type { CustomersQueryResponse } from "../../types/types";
import { API_ROUTES } from "../../lib/api";
import { ChevronRight, Search, SearchX, User, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Loader from "../ui/utils/Loading";


export const useGetCustomersQuery = () => {
    return useQuery({
        queryKey: ["get-customers"],
        queryFn: async () => {
            const res = await axios.get<CustomersQueryResponse>(API_ROUTES.CUSTOMER.GET, {
                withCredentials: true
            });
            return res.data
        }
    })
}

export default function Customer() {
    const [query, setQuery] = useState("");

    const { data, isLoading, isError } = useGetCustomersQuery();

    const customers = data?.data ?? [];

    const navigate = useNavigate();

    const filterCustomers = customers.filter((customer) => {
        const input = query.trim().toLowerCase();

        return (
            customer.name.toLowerCase().includes(input) ||
            customer.phone.toLowerCase().includes(input) ||
            customer.address.toLowerCase().includes(input) ||
            customer.email.toLowerCase().includes(input)
        );
    })

    return (
        <div className="p-3 w-full">
            <h1 className="text-md pb-4 font-bold text-[#352206]">Customers</h1>
            <div className="flex items-center justify-between w-full px-3 py-2 text-sm border border-[#e4daca] rounded-lg bg-white/70 focus-within:ring-2 focus-within:ring-[#d6c8b3] mb-3">
                <input
                    type="text"
                    placeholder="Search distributors"
                    className="w-full bg-transparent outline-none"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {query.length > 0 ?
                    <button
                        onClick={() => setQuery("")}
                        className="ml-2 shrink-0 text-neutral-400"
                    >
                        <X size={16} className="ml-2 shrink-0 text-neutral-400" />
                    </button> :
                    <Search size={16} className="ml-2 shrink-0 text-neutral-400" />
                }
            </div>

            {isLoading && <div className="flex justify-center items-center h-100"> <Loader /></div>}

            {isError && <p>Failed to fetch customers</p>}

            {!isLoading && !isError && (
                <div>
                    {filterCustomers.length > 0 ? (
                        filterCustomers.map((customer) => (
                            <div
                                key={customer.id}
                                className="pb-3"
                            >
                                <div className="flex justify-between items-center border border-[#e0d5c7] p-2 rounded-2xl">
                                    <div className="flex items-center gap-4 ">
                                        <div
                                            className="rounded-full bg-[#eedec9] p-2 text-[#665033]"
                                        >
                                            <User />
                                        </div>
                                        <div>
                                            <p className="font-bold">
                                                {customer.name}
                                            </p>
                                            <p className="text-sm text-neutral-500">
                                                {customer.email}
                                            </p>
                                            <p className="text-sm text-neutral-500">
                                                {customer.phone}
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <button
                                            onClick={() => navigate(`/createSecondaryOrder/${customer.id}`)}
                                        >
                                            <ChevronRight />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) :
                        <div className="flex flex-col items-center justify-center mt-6 gap-1">
                            <div
                                className="bg-[#f5e8d6] text-[#665033] p-3 rounded-full mb-2"
                            >
                                <SearchX />
                            </div>
                            <p className="font-bold">
                                No Matching Customers Found
                            </p>
                            <p className="text-center text-neutral-500 text-sm">
                                We couldn't find any customers matching '{query}'. Try another search.
                            </p>
                            <button
                                className="text-red-600 text-xs"
                                onClick={() => setQuery("")}
                            >
                                Clear search
                            </button>
                        </div>
                    }
                </div>
            )}
        </div>
    )
}