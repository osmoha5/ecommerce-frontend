import { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../config";
import Header from "../components/Header";

function MyOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const getMyOrders = async () => {
        try {
            const token = localStorage.getItem("usertoken");

            const response = await axios.get(
                `${backendUrl}/api/order/myorders`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                setOrders(response.data.orders);
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getMyOrders();
    }, []);

    if (loading) {
        return <p className="text-center mt-20">Loading orders...</p>;
    }

    return (
        <>
            <Header />

            <div className="pt-24 px-5 sm:px-16">

                <h1 className="text-2xl font-bold mb-6">
                    My Orders
                </h1>

                {orders.length === 0 ? (
                    <p className="text-gray-500">
                        You have not placed any orders yet.
                    </p>
                ) : (

                    orders.map((order) => (

                        <div
                            key={order._id}
                            className="border rounded-lg p-5 mb-6 shadow-sm"
                        >

                            <div className="flex justify-between flex-wrap gap-3 mb-4">
                                <div>
                                    <h1>Date</h1>
                                    <p className="text-sm text-gray-500">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </p>
                                </div>

                                <h2 className="font-bold text-indigo-600">
                                    Total: ${order.totalAmount}
                                </h2>
                            </div>

                            {order.items.map((item, index) => (

                                <div
                                    key={index}
                                    className="flex items-center gap-4 border-t py-4"
                                >

                                    <img
                                        src={`${backendUrl}/images/${item.product?.image}`}
                                        alt={item.product?.title || "Product"}
                                        className="w-20 h-20 object-cover rounded"
                                    />

                                    <div>
                                        <h3 className="font-semibold">
                                            {item.product?.title || "Product unavailable"}
                                        </h3>

                                        <p>Quantity: {item.quantity}</p>

                                        <p>
                                            Price: ${item.price}
                                        </p>

                                        <p className="font-semibold">
                                            Subtotal: ${(item.price * item.quantity).toFixed(2)}
                                        </p>
                                    </div>

                                </div>

                            ))}

                        </div>

                    ))

                )}

            </div>
        </>
    );
}

export default MyOrders;