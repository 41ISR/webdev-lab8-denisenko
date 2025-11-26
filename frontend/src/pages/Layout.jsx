import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar"
import "./Layout.css"

const Layout = () => {
    return (
    <>
        <NavBar />
        <main>
            <div id="outlet"><Outlet /></div>
        </main>
    </>
    )
}

export default Layout