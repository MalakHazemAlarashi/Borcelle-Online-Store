import { createContext, useContext, useState } from "react"

const AdminAuthContext = createContext(null)

const readSavedAdmin = () => {
    try {
        return JSON.parse(localStorage.getItem("admin_info"))
    } catch {
        return null
    }
}


export const AdminAuthProvider = ({ children }) => {
    const [adminToken, setAdminToken] = useState(localStorage.getItem("admin_token"))
    const [admin, setAdmin] = useState(readSavedAdmin())

    
    const adminLogin = (newToken, newAdmin) => {
        localStorage.setItem("admin_token", newToken)
        localStorage.setItem("admin_info", JSON.stringify(newAdmin))
        setAdminToken(newToken)
        setAdmin(newAdmin)
    }

    const adminLogout = () => {
        localStorage.removeItem("admin_token")
        localStorage.removeItem("admin_info")
        setAdminToken(null)
        setAdmin(null)
    }

    const isAdminLoggedIn = !!adminToken && !!admin

    return (
        <AdminAuthContext.Provider value={{ admin, adminToken, isAdminLoggedIn, adminLogin, adminLogout }}>
            {children}
        </AdminAuthContext.Provider>
    )
}


export const useAdminAuth = () => useContext(AdminAuthContext)
