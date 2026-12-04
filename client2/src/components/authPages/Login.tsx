import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query"
import type { SalesmanLogin } from "../../types/types"
import axios from "axios"
import { API_ROUTES } from "../../lib/api";



export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const loginSalesman = useMutation({
            mutationFn: async (data: SalesmanLogin) => {
                const res = await axios.post<Response>(API_ROUTES.USESALESMANLOGIN.POST, data, {
                    withCredentials: true
                });

                return res.data;
            },
            onSuccess: () => {
                alert("Login Successfull");
                setEmail("");
                setPassword("");
            }
        })


    const handleLoginSalesman = () => {
        loginSalesman.mutate({
            email,
            password
        })
    }

    const navigate = useNavigate()

    useEffect(() => {
        if (loginSalesman.isSuccess) {
            navigate("/customers")
        }
    }, [loginSalesman.isSuccess])

    return (
        <div className="w-screen h-screen">
            <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border"
            />
            <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border"
            />
            <button
                onClick={handleLoginSalesman}
            >
                Login
            </button>
        </div>
    )
}