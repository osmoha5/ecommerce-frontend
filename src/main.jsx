import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Products from './pages/Products.jsx'
import Contacts from './pages/Contacts.jsx'
import Cart from './pages/Cart.jsx'
import { Provider } from 'react-redux'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import MyOrders from './pages/MyOrders.jsx'
import Dashboard from './admin/dashboard.jsx'
import AddProduct from './admin/AddProduct.jsx'
import AdminLogin from './admin/AdminLogin.jsx'
import AdminOrders from './admin/AdminOrders.jsx'
import AdminProducts from './admin/AdminProducts.jsx'
import Orders from './admin/Orders.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { PersistGate} from 'redux-persist/integration/react'
import store from './redux/store/store.js'
import { persistStore } from 'redux-persist'


const router = createBrowserRouter([
  {
    path: '/', element: <App/>,
    children:[
      {
        path: "/", element: <Home/>
      },
      {
        path: "/AboutUs", element: <AboutUs/>
      },
      {
        path: "/Products", element: <Products/>
      },
      {
        path: "/Contacts", element: <Contacts/>
      },
      {
        path: "/Cart", element: <Cart/>
      },
      {
        path: "/register", element: <Register/>
      },
      {
        path: "/login", element: <Login/>
      },
      {
        path: "/my-orders", element: <MyOrders/>
      },
      {
         path: "/dashboard", element: <Dashboard/>
      },
      {
           path: "/add", element: <AddProduct/>
      },
      {
          path: "/admin/login", element: <AdminLogin />
      },
      {
        path: "/admin/Orders", element: <AdminOrders />
      },
      {
        path: "/list", element: <AdminProducts/>
      },
      {
        path: "/orders", element: <Orders/>
      }
    ]
  }
])
const persist = persistStore(store)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PersistGate persistor = {persist}>
   <Provider store={store} >

   <RouterProvider router={router}/>
    </Provider>
    </PersistGate>
  </StrictMode>,
)
