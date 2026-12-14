import { createContext, useContext, useState, useEffect } from "react"
import { CartService } from "../Services/Shopservice"
import { GuestCart } from "../Services/GuestCart"
import { useAuth } from "./AuthContext"

const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
    const { isLoggedIn } = useAuth()
    const [items, setItems] = useState([])
    const [guestItems, setGuestItems] = useState(() => GuestCart.getAll())
    const [serverCartLoaded, setServerCartLoaded] = useState(false)
    const [showCart, setShowCart] = useState(false)

    const [couponCode, setCouponCode] = useState(() => localStorage.getItem("coupon_code") || "")

    const applyCoupon = (code) => {
        const cleanCode = code.trim()
        setCouponCode(cleanCode)
        localStorage.setItem("coupon_code", cleanCode)
    }

    const removeCoupon = () => {
        setCouponCode("")
        localStorage.removeItem("coupon_code")
    }


    const openCart = () => setShowCart(true)
    const closeCart = () => setShowCart(false)

    const loadCart = async () => {
        try {
            const data = await CartService.GetCartService()
            setItems(data.data)
        } catch {
            setItems([])
        }
    }

    useEffect(() => {
        if (!isLoggedIn) {
            return
        }

        CartService.GetCartService()
            .then((data) => setItems(data.data))
            .catch(() => setItems([]))
            .finally(() => setServerCartLoaded(true))
    }, [isLoggedIn])

    const addToCart = async (product, quantity) => {
        if (!isLoggedIn) {
            setGuestItems(GuestCart.setQuantity(product, quantity))
            return
        }

        await CartService.AddToCartService(product.id, quantity)
        await loadCart()
    }

    const removeFromCart = async (cartItemId) => {
        if (!isLoggedIn) {
            setGuestItems(GuestCart.remove(cartItemId))
            return
        }

        await CartService.RemoveFromCartService(cartItemId)
        await loadCart()
    }

    const clearCart = async () => {
        if (!isLoggedIn) {
            GuestCart.clear()
            setGuestItems([])
            return
        }

        const data = await CartService.GetCartService()
        await Promise.all(data.data.map((item) => CartService.RemoveFromCartService(item.id)))
        await loadCart()
    }

    const moveGuestCartToAccount = async () => {
        const guestList = GuestCart.getAll()

        if (guestList.length === 0) {
            return
        }

        try {
            const data = await CartService.GetCartService()
            const accountItems = data.data

            for (const guestItem of guestList) {
                try {
                    const sameProduct = accountItems.find((item) => item.product && item.product.id === guestItem.product.id)
                    const newQuantity = sameProduct ? sameProduct.quantity + guestItem.quantity : guestItem.quantity
                    await CartService.AddToCartService(guestItem.product.id, newQuantity)
                } catch {
                }
            }
        } catch {
        }

        GuestCart.clear()
        setGuestItems([])
        await loadCart()
    }

    const cartItems = isLoggedIn ? items : guestItems
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

    const cartLoaded = isLoggedIn ? serverCartLoaded : true

    return (
        <CartContext.Provider value={{ cartItems, cartCount, cartLoaded, loadCart, addToCart, removeFromCart, clearCart, moveGuestCartToAccount, showCart, openCart, closeCart, couponCode, applyCoupon, removeCoupon }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)