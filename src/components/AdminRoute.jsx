import { Outlet } from "react-router"
import { useAdminAuth } from "../Contexts/Adminauthcontext"
import NotAuthorized from "../Pages/Dashboard/NotAuthorized"


const AdminRoute = () => {
    const { isAdminLoggedIn } = useAdminAuth()

    if (!isAdminLoggedIn) {
        return <NotAuthorized />
    }

    
    return <Outlet />
}

export default AdminRoute
