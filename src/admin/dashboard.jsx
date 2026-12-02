import { CiSquarePlus } from "react-icons/ci";
import { CiCircleList } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { Link } from "react-router-dom";

function Dashboard() {
    return <div className="w-[18%] mt-2 fixed h-screen border-gray-300 border-r-2">
        <div className="flex flex-col gap-4">

            <Link to='/add'>
                <div className="flex gap-4 pt-6 ml-[20%] border-gray-300 border-2 border-r-0 px-3 py-2 rounded-1">
                    <h1 className="text-3xl"><CiSquarePlus /></h1>
                    <p>Add items</p>
                </div>
            </Link>
            <Link to="/list">
                <div className="flex gap-4 pt-6 ml-[20%] border-gray-300 border-2 border-r-0 px-3 py-2 rounded-1">
                    <h1 className="text-3xl"><CiCircleList /></h1>
                    <p>list items</p>
                </div>
            </Link>
                
                <Link to="/Orders">
                <div className="flex gap-4 pt-6 ml-[20%] border-gray-300 border-2 border-r-0 px-3 py-2 rounded-1">
                    <h1 className="text-3xl"><CiShoppingCart /></h1>
                    <p>orders</p>
                </div>
                </Link>

        </div>

    </div>
}
export default Dashboard