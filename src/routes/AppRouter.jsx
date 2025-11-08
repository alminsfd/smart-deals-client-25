import { createBrowserRouter } from "react-router";
import MainLayout from '../layout/MainLayout.jsx';

import Registerpage from "../pages/Registerpage";
import Login from "../pages/Login.jsx";
import Homepage from "../pages/Homepage.jsx";
import MYproduct from "../pages/MYproduct.jsx";
import PrivateRoute from "./PrivateRoute.jsx";
import Resetpage from "../pages/Resetpage.jsx";
import Moredeatails from "../pages/Moredeatails.jsx";
import Mybids from "../pages/Mybids.jsx";
import Createproducts from "../components/Createproducts.jsx";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout></MainLayout>,
        children: [
            {
                index: true,
                Component: Homepage
            },
            {
                path: '/register',
                Component: Registerpage
            },
            {
                path: '/login',
                Component: Login
            },
            {
                path: '/myproducts',
                element: <PrivateRoute>
                    <MYproduct></MYproduct>
                </PrivateRoute>
            },
            {
                path: '/reset',
                Component: Resetpage
            },
            {
                path: '/bids',
                Component: Mybids
            }
        ]
    },
    {
        path: 'productdetails/:id',
        Component: Moredeatails,
        loader: ({ params }) => fetch(`http://localhost:5000/products/${params.id}`)
    },
    {
        path:'/createproduct',
       element:<PrivateRoute>
        <Createproducts></Createproducts>
       </PrivateRoute>

    }
]);