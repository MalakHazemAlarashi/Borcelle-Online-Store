import { createContext, useContext, useState, useEffect } from "react"
import { flushSync } from "react-dom"

const ThemeContext = createContext(null)


const getFirstTheme = () => {
    const savedTheme = localStorage.getItem("theme")

    if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(getFirstTheme)

    
    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", theme)
    }, [theme])

    
    const toggleTheme = (event) => {
        const newTheme = theme === "dark" ? "light" : "dark"
        
        localStorage.setItem("theme", newTheme)

        const canAnimate = document.startViewTransition
            && event
            && !window.matchMedia("(prefers-reduced-motion: reduce)").matches

        
        if (!canAnimate) {
            setTheme(newTheme)
            return
        }

        
        const x = event.clientX
        const y = event.clientY
        const radius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        )

        
        const transition = document.startViewTransition(() => {
            document.documentElement.setAttribute("data-bs-theme", newTheme)
            
            flushSync(() => setTheme(newTheme))
        })

        
        transition.ready.then(() => {
            document.documentElement.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 700, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
            )
        })
    }

    return (
        <ThemeContext.Provider value={{ theme, isDark: theme === "dark", toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}


export const useTheme = () => useContext(ThemeContext)
