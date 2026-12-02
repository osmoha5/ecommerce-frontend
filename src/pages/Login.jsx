import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { backendUrl } from "../config.js";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
function Login() {

const navigate = useNavigate();
const location = useLocation();
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const response = await axios.post(`${backendUrl}/api/user/login`,
            {email, password}
        )
        if (response.data.success && response.data.token) {
            toast.success(response.data.message, {position: "top-right"});
            localStorage.setItem("usertoken", response.data.token);
            navigate(location.state?.from === "/Cart" ? "/Cart" : "/");
        } else if (response.data.success) {
            toast.error("Login response did not include an authentication token.");
        } else {
            toast.error(response.data.message);
        }
    }catch (error) {
        console.log(error);
        toast.error(error.message);
    }

}
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <form onSubmit={handleLogin} className="space-y-5">
          {location.state?.reason === "checkout" && (
            <p className="text-center text-sm text-slate-600">
              Please log in to place your order. You will return to your cart afterward.
            </p>
          )}
          {location.state?.notice && (
            <p className="text-center text-sm text-slate-600">{location.state.notice}</p>
          )}

           
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input value={email} onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter your email"
              className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Password
            </label>
            <input value={password} onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
          >
            login
          </button>

        </form>

        <p className="text-center text-sm text-slate-500 mt-7">
           Don't have an account?
          <Link to="/register" className="text-blue-600 font-semibold ml-1">
            register
          </Link>
        </p>

      </div>
      <Toaster/>
    </div>
  );
}

export default Login;