import { Outlet } from "react-router"
import { useAuth } from "../Contexts/AuthContext"
import NotAuthorized from "../Pages/Dashboard/NotAuthorized"

const ProtectedRoute = () => {
    const { isLoggedIn } = useAuth()

    if (!isLoggedIn) {
        return <NotAuthorized loginPath="/login" message="Please log in to see this page." buttonText="Go to login" />
    }

    return <Outlet />
}

export default ProtectedRoute