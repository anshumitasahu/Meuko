import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { ReactNode } from "react";
import { API_ROUTES } from "../../lib/api";
import { Navigate } from "react-router-dom";
import Loader from "../ui/utils/Loading";


export default function Auth({
    children
}: {
    children: ReactNode
}) {
    const { isLoading, isError, data } = useQuery({
        queryKey: ['me'],
        queryFn: async () => {
            const res = await axios.get(API_ROUTES.ME.GET, {
                withCredentials: true
            })
            return res.data;
        },
    })

    if (isLoading) {
        return <div className="w-screen h-100 flex justify-center items-center">
            <Loader />
        </div>
    }

    if (isError || !data?.success) {
        return <Navigate to="/" replace />
    }


    return <>{children}</>
}