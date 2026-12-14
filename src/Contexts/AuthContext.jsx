import { createContext, useContext, useState } from "react"

const AuthContext = createContext(null)

const readSavedUser = () => {
    try {
        return JSON.parse(localStorage.getItem("user_info"))
    } catch {
        return null
    }
}

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"))
    const [user, setUser] = useState(readSavedUser())

    
    const login = (newToken, newUser) => {
        localStorage.setItem("token", newToken)
        localStorage.setItem("user_info", JSON.stringify(newUser))
        setToken(newToken)
        setUser(newUser)
    }

    const logout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("user_info")
        setToken(null)
        setUser(null)
    }

    
    const updateUser = (changes) => {
        const updatedUser = { ...user, ...changes }
        localStorage.setItem("user_info", JSON.stringify(updatedUser))
        setUser(updatedUser)
    }

    const isLoggedIn = !!token && !!user

    return (
        <AuthContext.Provider value={{ user, token, isLoggedIn, login, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    )
}


export const useAuth = () => useContext(AuthContext)
