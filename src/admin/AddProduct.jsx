import { useRef, useState } from "react";
import axios from "axios";
import { FiUploadCloud, FiImage } from "react-icons/fi";
import Dashboard from "./dashboard";
import { backendUrl } from "../config";
import toast, { Toaster } from "react-hot-toast";


function AddProduct() {
    const [loading, setLoading] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);
    const formRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("AdminLogin");
        if (!token) {
            toast.error("Please log in to add a product");
            return;
        }

        try {
            setLoading(true);
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
            formData.append("price", price);
            formData.append("image", image);

            const response = await axios.post(`${backendUrl}/api/product/add`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });

            if (response.data.success) {
                toast.success(response.data.message);
                setTitle("");
                setDescription("");
                setPrice("");
                setImage(null);
                formRef.current?.reset();
            } else {
                toast.error(response.data.message || "Unable to add product");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
            <div>
                <Dashboard />
                <div className="min-h-screen ml-[20%] bg-gray-50 p-6 md:p-10">
                    <div className="max-w-5xl mx-auto">

                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900">
                                Add Product
                            </h1>
                            <p className="text-gray-500 mt-2">
                                Create and add a new product to your store.
                            </p>
                        </div>

                        <form ref={formRef} onSubmit={handleSubmit}

                            className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                {/* Product Information */}
                                <div className="space-y-6">

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Product Name
                                        </label>
                                        <input   
                                        value={title}
                                        onChange={(e)=>setTitle(e.target.value)}

                                            placeholder="Enter product name"
                                            required
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Product Description
                                        </label>
                                        <textarea
                                            rows="5"
                                            value={description}
                                            onChange={(e)=>setDescription(e.target.value)}

                                            placeholder="Write product description..."
                                            required
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none resize-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Product Price
                                        </label>
                                        <input
                                            type="number"
                                             value={price}
                                             onChange={(e)=>setPrice(e.target.value)}
                                            placeholder="Enter product price"
                                            required
                                            min="0"
                                            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                                        />
                                    </div>

                                </div>

                                {/* Product Image */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Product Image
                                    </label>

                                    <label className="h-72 border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-400">

                                        <div className="bg-blue-50 p-4 rounded-full mb-4">
                                            <FiUploadCloud size={35} className="text-blue-600" />
                                        </div>

                                        <h3 className="font-semibold text-gray-700">
                                            Upload Product Image
                                        </h3>

                                        <p className="text-sm text-gray-400 mt-2">
                                            PNG, JPG or JPEG
                                        </p>

                                        <span className="mt-5 px-5 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-semibold text-gray-700">
                                            Choose Image
                                        </span>

                                        <input
                                            type="file"
                                            accept="image/*"
                                              onChange={(e)=>setImage(e.target.files[0])}
                                            className="hidden"
                                            required
                                        />

                                    </label>

                                    <div className="mt-5 p-4 border border-gray-200 rounded-xl flex items-center gap-3">
                                        <div className="bg-gray-100 p-3 rounded-lg">
                                            <FiImage size={22} className="text-gray-500" />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-gray-700">
                                              {image ? image.name : "product image"}
                                            </p>
                                            <p className="text-xs text-gray-400">
                                             {image ? "Image selected" : "no image selected"}
                                            </p>
                                        </div>
                                    </div>

                                </div>

                            </div>

                            {/* Buttons */}
                            <div className="flex justify-end gap-3 mt-10 pt-6 border-t border-gray-100">

                                <button
                                    type="reset"
                                       onClick={()=>{
                                        setTitle("")
                                        setDesciription("")
                                        setPrice("")
                                        setImage(null)
                                       }}
                                    className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold"
                                >
                                    Clear
                                </button>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {loading ? "Adding..." : "Add Product"}
                                </button>

                            </div>
                        </form>
                    </div>
                </div>
                <Toaster/>
            </div>
        );
}

export default AddProduct