import { useQuery } from "@tanstack/react-query";
import { Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import axios from "axios";
import { API_ROUTES } from "../../lib/api";

export default function Auth({
    children
}: {
    children: ReactNode;
}) {

    const { isLoading, isError, isSuccess, data } = useQuery({
        queryKey: ["me"],

        queryFn: async () => {
            const res = await axios.get(API_ROUTES.ME.GET, {
                withCredentials: true,
            });

            return res.data

        },

        retry: false,
    });

    if (isLoading) {
        return <div>Loading..</div>;
    }

    const isAUthenticated = isSuccess && data?.success;
    const location = useLocation();

    if (!isAUthenticated) {
        if (location.pathname !== "/auth") {
            return <Navigate to="/auth" replace />;
        }
        return <>{children}</>;
    }


    const ALLOWED_PATHS = ["/customers", "/products", "/salesman", "/distributors", "/orders", "/dashboard"];


    if (!ALLOWED_PATHS.includes(location.pathname)) {
        return <Navigate to="/dashboard" replace />
    }

    // if (isError || !data.success) {
    //     return <Navigate to="/auth" replace />;
    // }

    return <>{children}</>;
}
