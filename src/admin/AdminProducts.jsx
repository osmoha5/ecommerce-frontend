
import { useState, useEffect } from "react";
import axios from "axios";
import { FiTrash2, FiPlus, FiSearch } from "react-icons/fi";
import { backendUrl } from "../config";
import Dashboard from "./dashboard";
import toast  from "react-hot-toast"

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true)

  // Fetch All Products
  const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${backendUrl}/api/product/get`);
            console.log('product data:', response.data);
            setProducts(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching product data:', error);
        }
    }

  // Delete Product
  const deleteProduct = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this product?"
      );

      if (!confirmDelete) return;

      const token = localStorage.getItem("AdminLogin");

      const response = await axios.delete(
        `${backendUrl}/api/product/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        fetchProducts();
      }

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
        <Dashboard/>
   
    <div className="min-h-screen ml-[20%] bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Products
            </h1>
            <p className="text-gray-500 mt-2">
              Manage all your store products.
            </p>
          </div>

          <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700">
            <FiPlus size={20} />
            Add Product
          </button>
        </div>

        {/* Search */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6 flex items-center gap-3">
          <FiSearch size={20} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full outline-none"
          />
        </div>

        {/* Product List */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-500">
            <div className="col-span-2">Image</div>
            <div className="col-span-6">Product Name</div>
            <div className="col-span-3">Price</div>
            <div className="col-span-1 text-center">Action</div>
          </div>

          {/* Product Rows */}
          {products.map((product) => (
            <div
              key={product._id}
              className="grid grid-cols-12 gap-4 items-center px-6 py-4 border-b border-gray-100"
            >
              <div className="col-span-2">
                <img
                  src={`${backendUrl}/images/${product.image}`}
                  alt={product.title}
                  className="w-16 h-16 rounded-lg object-cover"
                />
              </div>

              <div className="col-span-6">
                <h3 className="font-semibold text-gray-800">
                  {product.title}
                </h3>
              </div>

              <div className="col-span-3">
                <p className="font-semibold text-gray-800">
                  ${product.price}
                </p>
              </div>

              <div className="col-span-1 flex justify-center">
                <button
                  onClick={() => deleteProduct(product._id)}
                  className="p-2.5 rounded-lg text-red-500 bg-red-50 hover:bg-red-100"
                >
                  <FiTrash2 size={19} />
                </button>
              </div>
            </div>
          ))}

          {products.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              No products found.
            </div>
          )}

        </div>

      </div>
    </div>
     </div>
  );
}

export default AdminProducts;
