import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { backendUrl } from "../config.js";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
function Register() {

const navigate = useNavigate();
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const handleRegister = async (e) => {
    e.preventDefault();
    try {
        const response = await axios.post(`${backendUrl}/api/user/register`,
            {name, email, password}
        )
        if (response.data.success) {
            if (!response.data.token) {
                localStorage.removeItem("usertoken");
                navigate("/login", {
                    state: { notice: "Your account was created. Please log in to continue." }
                });
                return;
            }
            toast.success(response.data.message, {position: "top-right"});
            localStorage.setItem("usertoken", response.data.token);
            navigate("/");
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

        <form onSubmit={handleRegister} className="space-y-5">

           <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
                 Name
            </label>
            <input value={name} onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Enter your full name"
              className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>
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
            Register
          </button>

        </form>

        <p className="text-center text-sm text-slate-500 mt-7">
         Already have an account
          <Link to="/login" className="text-blue-600 font-semibold ml-1">
            login
          </Link>
        </p>

      </div>
      <Toaster/>
    </div>
  );
}

export default Register;