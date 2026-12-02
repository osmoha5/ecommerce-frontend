import { useState, useEffect } from "react"
import { CiMenuFries } from "react-icons/ci";
import { MdRestaurantMenu } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { FaOpencart } from "react-icons/fa";
import { useSelector } from "react-redux";

function Header() {
    const numberOfItems = useSelector((state) => state.cart.items)



    const [isScrolling, setIsScrolling] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [isLogin, setIsLogin] = useState(false)

    useEffect(() => {
        const token = localStorage.getItem("usertoken")
        setIsLogin(!!token)

    })

const navigate = useNavigate()
const logout = () => {
    localStorage.clear("usertoken")
    setIsLogin(false)
    navigate('/login')
}


    const HandleIsOpen = () => {
        setIsOpen(true)
    }
    const HandleClose = () => {
        setIsOpen(false)
    }

    useEffect(() => {
        const HandleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolling(true)
            } else {
                setIsScrolling(false)
            }
        }
        window.addEventListener('scroll', HandleScroll)
        return () => window.removeEventListener('scroll', HandleScroll)
    }, [])






    return (
        <div className={`fixed top-0 left-0 z-50 flex w-full justify-around items-center rounded-2xl bg-gray-300 p-6 border-b-2 border-amber-200 ${isScrolling ? 'bg-blue-200 text-black' : 'bg-transparent'}`}>
            <h1 className="text-4xl font-bold">Os-Compony </h1>
            <div>
                <ul style={{ display: isOpen == true ? 'block' : '' }} className="lg:flex hidden text-2xl text-blue-400  gap-20">

                    <Link to="/">
                        <li>Home</li>
                    </Link>

                    <Link to='/Aboutus'>
                        <li>About</li>
                    </Link>

                    <li>Contect</li>

                </ul>


            </div>

            {
                isLogin ? (
                    <>
                    <Link to='/my-orders'>
                    <h1> My Orders</h1>
                    </Link>
                    <button onClick={logout} className="bg-orange-500 px-8 rounded-2xl py-1 text-white mx-1" >logout</button>
                    </>
                ) : (

                    <div style={{ display: isOpen == true ? 'block' : '' }} className="hidden lg:block">
                        <Link to='/login'>
                            <button className="bg-orange-500 px-8 rounded-2xl py-1 text-white mx-1">Sign in</button>
                        </Link>
                        <Link to='/register'>
                            <button className="bg-orange-500 px-8 rounded-2xl py-1 text-white">Sign Up</button>
                        </Link>
                    </div>

                )
            }

            <div className="lg:hidden  relative text-3xl  ">
                <p onClick={HandleIsOpen} style={{ display: isOpen == true ? 'none' : 'block' }} className="absolute -right-3 -top-10  text-orange-500"><CiMenuFries /></p>
                <p onClick={HandleClose} style={{ display: isOpen == true ? 'block' : 'block' }} className="absolute -right-3 -top-3  text-orange-500"><MdRestaurantMenu /></p>
            </div>

            <Link to='/cart'>

                <div className="relative">
                    <p className="text-4xl"> <FaOpencart /></p>
                    <p className="absolute bg-black w-6 h-6 rounded-full text-center leading-5 text-2xl text-white top-4 right-10">{numberOfItems.length}</p>

                </div>
            </Link>
        </div>
    )
}
export default Header