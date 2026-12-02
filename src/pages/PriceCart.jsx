import { useDispatch, useSelector } from "react-redux"
import axios from "axios"
import { toast } from "react-hot-toast"
import { backendUrl } from "../config"
import { clearCart } from "../redux/reduce/Cart"
function PriceCart() {
    const dispatch = useDispatch()
    const items = useSelector((state) => state.cart.items)

    const handleorderplace = async () =>{

    
        if (items.length === 0) {
        toast.error("Cart is empty", { position: "top-right"})
        return
    }
    const token = localStorage.getItem("usertoken")
    if(!token){
        toast.error("please log in to place an order",{ position: "top-right"})
        return
    }
        try {
            const orderItems = items.map((item) => ({
                product: item._id ?? item.id,
                quantity: item.quantity,

            }));
            const response = await axios.post(`${backendUrl}/api/order/place`, { orderItems },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            if (response.data.success) {
                dispatch(clearCart())
                toast.success(response.data.message, { position: "top-right" });
            } else {
                toast.error(response.data.message || "Unable to place order", { position: "top-right" });
            }
        } catch (error) {
            console.log("Error placing order:", error);
            if (error.response?.status === 401) {
                localStorage.removeItem("usertoken");
                toast.error("Your session has expired. Please log in again.", { position: "top-right" });
                return;
            }
            toast.error(error.response?.data?.message || error.message, { position: "top-right" });
        }
    }
        const { qty, price } = items.reduce((totals, item) => {
            totals.qty += Number(item.quantity) || 0
            totals.price += (Number(item.price) || 0) * (Number(item.quantity) || 0)
            return totals
        }, { qty: 0, price: 0 })
        return <div className="w-full sm:w-75 mt-5">
            <div className="flex justify-between w-full border-b-2 border-gray-200 my-4">
                <h1 className="font-bold">total quantity</h1>
                <h1 className="font-bold">{qty}</h1>
            </div>
            <div className="flex justify-between w-full border-b-2 border-gray-200 my-4">
                <h1 className="font-bold">total price</h1>
                <h1 className="font-bold">${Number(price).toFixed(2)}</h1>
            </div>
            <button onClick={handleorderplace} className="bg-black px-20 py-1 rounded-sm text-white">Buy Now</button>
        </div>

    }
    export default PriceCart