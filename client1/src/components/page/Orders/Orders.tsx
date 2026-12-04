import { useState } from "react";
import PrimaryOrder from "./PrimaryOrders";
import SecondaryOrders from "./SecondaryOrders";


export default function Orders() {
    const [isActiveTab, setIsActiveTab] = useState("primary")

    return (
        <div className="p-8 w-full">
            <div className="flex gap-2">
                <button
                    className="rounded-md p-2 font-bold"
                    onClick={() => { setIsActiveTab("primary") }}
                    style={{
                        backgroundColor: isActiveTab == "primary" ? "#3f2a0c" : "#E6DED2",
                        color: isActiveTab == "primary" ? "#fff" : "#000"
                    }}
                >
                    Primary Order
                </button>
                <button
                    className="font-bold rounded-md p-2"
                    onClick={() => { setIsActiveTab("secondary") }}
                    style={{
                        backgroundColor: isActiveTab == "secondary" ? "#3f2a0c" : "#E6DED2",
                        color: isActiveTab == "secondary" ? "#fff" : "#000"
                    }}
                >
                    Secondary Order
                </button>
            </div>
            {isActiveTab == "primary" ? <PrimaryOrder /> : <SecondaryOrders />}
        </div>
    )
}