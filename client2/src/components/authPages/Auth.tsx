import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { ReactNode } from "react";
import { API_ROUTES } from "../../lib/api";
import { Navigate, useLocation } from "react-router-dom";
import Loader from "../ui/utils/Loading";


export default function Auth({
    children
}: {
    children: ReactNode
}) {
    const { isLoading, isError, isSuccess, data } = useQuery({
        queryKey: ['me'],
        queryFn: async () => {
            const res = await axios.get(API_ROUTES.ME.GET, {
                withCredentials: true
            })
            return res.data;
        },

        retry: false,
    })

    if (isLoading) {
        return <div className="w-screen h-100 flex justify-center items-center">
            <Loader />
        </div>
    }

    const isAUthenticated = isSuccess && data?.success;
    const location = useLocation();

    if (!isAUthenticated) {
        if (location.pathname !== "/auth") {
            return <Navigate to="/auth" replace />;
        }
        return <>{children}</>;
    }


    if (isSuccess) {
        const ALLOWED_PATHS = ["/customers", "/createPrimaryOrder/:id", "/distributors", "/orders", "/createSecondaryOrder/:id"];

        if (!ALLOWED_PATHS.includes(location.pathname)) {
            return <Navigate to="/customers" replace />
        }
    }

    // if (isError || !data.success) {
    //     return <Navigate to="/auth" replace />
    // }


    return <>{children}</>
}