import { useState } from "react"
import { Button } from "react-bootstrap"
import { Link } from "react-router"
import { useTranslation } from "react-i18next"
import { useCart } from "../Contexts/CartContext"




const ProductHoverButtons = ({ product, small = false }) => {
    const { t } = useTranslation()
    const { cartItems, addToCart, openCart } = useCart()

    const [adding, setAdding] = useState(false)
    const [errorMsg, setErrorMsg] = useState(null)

    const handleAddToCart = async () => {
        setAdding(true)
        setErrorMsg(null)

        
        const inCart = cartItems.find((item) => item?.product?.id === product.id)
        const newQuantity = inCart ? inCart.quantity + 1 : 1

        try {
            await addToCart(product, newQuantity)
            
            openCart()
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setAdding(false)
        }
    }

    const buttonSize = small ? "sm" : undefined

    const errorText = errorMsg ? <div className="text-danger small w-100 text-center">{errorMsg}</div> : <></>

    return (
        <div className={"hover-buttons gap-2 " + (small ? "flex-row" : "flex-column")}>
            <Button className="B1" variant="danger" size={buttonSize} disabled={adding} onClick={handleAddToCart}>
                {adding ? t("adding") : t("add_to_cart")}
            </Button>
            <Button as={Link} to={`/product/${product.id}`} variant="outline-danger" size={buttonSize} className="B2 bg-body">
                {t("view_details")}
            </Button>
            {errorText}
        </div>
    )
}

export default ProductHoverButtons
