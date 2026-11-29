import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, Plus, ShoppingBag, X } from "lucide-react"
import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type { CreateSecondaryOrderProps } from "../../types/types";
import { API_ROUTES } from "../../lib/api";
import axios from "axios";
import { useGetProductsQuery } from "../../../../client1/src/components/page/Product"

export default function CreateSecondaryOrder() {
    const [productId, setProductId] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [addedItems, setAddedItems] = useState<
        { product: number; quantity: number }[]
    >([]);

    const { data: productResponse } = useGetProductsQuery();
    const products = productResponse?.data ?? [];

    const navigate = useNavigate()

    const { id } = useParams();
    const customerId = Number(id);

    const queryClient = useQueryClient();

    const createSecondaryOrders = useMutation({
        mutationFn: async (data: CreateSecondaryOrderProps) => {
            const res = await axios.post<Response>(API_ROUTES.SECONDARYORDER.POST(customerId), data, {
                withCredentials: true
            });
            return res.data;
        },
        onSuccess: () => {
            alert("Order Created successfully");

            setProductId("");
            setQuantity(1);
            setAddedItems([]);

            queryClient.invalidateQueries({
                queryKey: ["get-customers"]
            })
        }
    });

    const handleCreateSecondaryOrders = () => {
        if (addedItems.length === 0) {
            return alert("Please enter valid product details and quantity")
        }

        if (addedItems.some((items) => items.quantity === 0) || addedItems.some((items) => items.product <= 0)) {
            return alert("ah ky re tum ?! kabhi quantity nhii dete tho kabhi name nhi dete")
        }

        createSecondaryOrders.mutate({
            customerId,
            items: addedItems.map((item) => ({
                productId: item.product,
                quantity: item.quantity
            }))
        })
    }
    const totalPrice = addedItems.reduce((total, items) => {
        const product = products.find(product => product.id == items.product);

        return total + (product?.price || 0) * items.quantity
    }, 0)

    return (
        <div className="relative flex flex-col items-center mt-6">
            <div className="flex justify-center items-center w-full">
                <button
                    onClick={() => navigate(-1)}
                    className="absolute left-0 top-0"
                >
                    <ChevronLeft />
                </button>

                <div className="font-bold text-center">
                    Secondary Order
                </div>
            </div>

            <div className="p-4">
                <div>
                    <p
                        className="font-bold text-sm"
                    >
                        Product
                    </p>

                    <select
                        name="product"
                        id="product"
                        value={productId}
                        onChange={(e) => setProductId(e.target.value)}
                        className="w-full border border-[#e4daca] p-2 rounded-lg"
                    >
                        <option value="">Select</option>
                        {products.map((product) => (
                            <option
                                value={product.id}
                                key={product.id}
                            >
                                {product.name} : {product.price}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="mt-3">
                    <p
                        className="font-bold text-sm"
                    >
                        Quantity
                    </p>
                    <input
                        type="number"
                        min={1}
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="p-2 px-3 text-sm border border-[#e4daca] rounded-lg outline-0 focus:ring ring-[#d6c8b3] bg-white/70 w-full"
                    />
                </div>
                <div className="mt-3 border border-neutral-300 p-3 rounded-lg min-h-40">
                    <div
                        className="flex justify-between border-b border-neutral-300 pb-1"
                    >
                        <div
                            className="font-bold text-sm"
                        >
                            Added Items
                        </div>
                        <div
                            className="text-[#352206] font-bold"
                        >
                            Total: ₹{totalPrice}
                        </div>
                    </div>
                    {addedItems.length === 0 ? (
                        <div className="flex flex-col justify-center items-center text-neutral-500 pt-4">
                            <ShoppingBag size={50} strokeWidth={0.5} />
                            <div className="text-sm mt-1">
                                No items added yet
                            </div>
                        </div>
                    ) : (
                        addedItems.map((item, index) => {
                            const product = products.find(product => product.id === item.product);

                            return (
                                <div
                                    key={index}
                                    className="flex justify-between items-center pt-1"
                                >

                                    <div>
                                        <div>
                                            {product?.name}
                                        </div>
                                        <div className="text-neutral-500 text-xs">
                                            ₹{product?.price} x {item.quantity}
                                        </div>
                                    </div>
                                    <div
                                        className="flex gap-2 justify-between items-center"
                                    >
                                        <div
                                            className="font-semibold"
                                        >
                                            ₹{(product?.price || 0) * item.quantity}
                                        </div>
                                        <button
                                            onClick={() => {
                                                setAddedItems(prev =>
                                                    prev.filter((_, items) => items !== index)
                                                )
                                            }}
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                </div>

                            )
                        })
                    )}
                </div>
                <div
                    className="text-[#58401c] border border-[#58401c] w-full mt-3 py-1.5 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                    <Plus size={16} />
                    <button
                        onClick={() => {
                            if (!productId) {
                                alert("Choose a product")
                                return
                            }
                            setAddedItems(prev => [
                                ...prev,
                                {
                                    product: Number(productId),
                                    quantity: Number(quantity)
                                }
                            ]);
                            setProductId("");
                            setQuantity(1);
                        }}
                    >
                        Add More Items
                    </button>
                </div>
                <div className="mt-5">
                    <button
                        onClick={handleCreateSecondaryOrders}
                        disabled={createSecondaryOrders.isPending}
                        className="bg-[#58401c] text-white font-bold py-1.5 w-full rounded-lg"
                    >
                        {createSecondaryOrders.isPending ? <div>Creating.. </div> : <div>Create Order</div>}
                    </button>
                </div>
            </div>
        </div>
    )
}