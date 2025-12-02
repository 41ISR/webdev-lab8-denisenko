
import { createBrowserRouter } from "react-router-dom"
import Register from "../pages/Register"
import Login from "../pages/Login"
import Layout from "../pages/Layout"
import Board from "../pages/ItemsList"
// import Board from "../pages/Board"
import Logout from "../pages/Logout"
import CreateItem from "../components/CreateItem"
import ItemDetail from "../pages/ItemDetails"
// import AuthGuard from "../components/AuthGuard"

export const router = createBrowserRouter(
    [
        {
            path: "/register",
            element: <Register />
        },

        {
            path: "/login",
            element: <Login />
        },
        {
            path: "/logout",
            element: <Logout />
        },

        {
            path: "/",
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <Board />
                },
                {
                path: "/create-item",
                element: (
                    <CreateItem />)
                },
                {
                    path: "/item-detail/:id",
                    element: <ItemDetail />
                },
            ]
        },

        

        
    ]
)
