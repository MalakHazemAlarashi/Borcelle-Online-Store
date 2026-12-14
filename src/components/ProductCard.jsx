import { Link } from "react-router"
import { Button } from "react-bootstrap"
import { FaStar } from "react-icons/fa"
import { useState } from "react"
import { useAuth } from "../Contexts/AuthContext"
import { useCart } from "../Contexts/CartContext"
import HeartButton from "./HeartButton"
import { FavouriteService } from "../Services/Shopservice"
import { GuestFavourites } from "../Services/GuestFavourites"
import { useTranslation } from "react-i18next"

const ProductCard = ({ product, layout = "grid", onFavouriteChange }) => {
    const { t } = useTranslation()

    const { isLoggedIn } = useAuth()
    const { cartItems, addToCart } = useCart()

    
    
    
    
    const [isFavourite, setIsFavourite] = useState(() =>
        isLoggedIn ? product.is_favorite === true : GuestFavourites.isFavourite(product.id)
    )
    const [favBusy, setFavBusy] = useState(false)
    const [favError, setFavError] = useState(null)

    const handleFavouriteClick = async () => {
        const willBeFavourite = !isFavourite
        setFavError(null)

        
        if (!isLoggedIn) {
            if (willBeFavourite) {
                GuestFavourites.add(product)
            } else {
                GuestFavourites.remove(product.id)
            }

            setIsFavourite(willBeFavourite)

            if (onFavouriteChange) {
                onFavouriteChange(product.id, willBeFavourite)
            }
            return
        }

        
        setIsFavourite(willBeFavourite)
        setFavBusy(true)

        try {
            if (willBeFavourite) {
                await FavouriteService.AddFavouriteService(product.id)
            } else {
                await FavouriteService.RemoveFavouriteService(product.id)
            }

            if (onFavouriteChange) {
                onFavouriteChange(product.id, willBeFavourite)
            }
        } catch (err) {
            
            setIsFavourite(!willBeFavourite)
            setFavError(err.message)
        } finally {
            setFavBusy(false)
        }
    }

    const [adding, setAdding] = useState(false)
    const [added, setAdded] = useState(false)
    const [errorMsg, setErrorMsg] = useState(null)

    const handleAddToCart = async () => {
        setAdding(true)
        setAdded(false)
        setErrorMsg(null)

        
        const inCart = cartItems.find((item) => item?.product?.id === product.id)
        const newQuantity = inCart ? inCart.quantity + 1 : 1

        try {
            await addToCart(product, newQuantity)
            setAdded(true)
            
            setTimeout(() => setAdded(false), 2000)
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setAdding(false)
        }
    }

    
    const addButtonText = adding ? t("adding") : added ? t("added") : t("add_to_cart")

    
    const shownError = errorMsg || favError
    const errorText = shownError ? <div className="text-danger small mt-2">{shownError}</div> : <></>

    
    const rating = (
        <div className="d-flex align-items-center gap-1 mt-1">
            <FaStar color="#ff9017" size={14} />
            <FaStar color="#ff9017" size={14} />
            <FaStar color="#ff9017" size={14} />
            <FaStar color="#ff9017" size={14} />
            <FaStar color="#d0d0d0" size={14} />
            <span className="ms-1" style={{ color: "#ff9017" }}>7.5</span>
        </div>
    )

    const image = product.image
        ? <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        : <div className="bg-light h-100 w-100"></div>

    const price = (
        <div>
            <span className="fw-bold fs-5">${product.price}</span>
            {product.originalPrice ? <span className="text-muted text-decoration-line-through ms-2">${product.originalPrice}</span> : <></>}
        </div>
    )

    
    const wishlistButton = (
        <HeartButton liked={isFavourite} disabled={favBusy} onClick={handleFavouriteClick} />
    )

    if (layout === "list") {
        return (
            <div className="border rounded bg-body p-3 mb-3 d-flex flex-column flex-sm-row gap-3">
                <Link
                    to={`/product/${product.id}`}
                    className="d-block border rounded p-2 flex-shrink-0 mx-auto mx-sm-0"
                    style={{ width: "180px", height: "160px" }}
                >
                    {image}
                </Link>

                <div className="flex-grow-1 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start gap-2">
                        <div>
                            {price}
                            {rating}
                            <Link to={`/product/${product.id}`} className="text-muted text-decoration-none d-block mt-2">
                                {product.name}
                            </Link>
                            <div className="text-muted small mt-1">{product.category ? product.category.name : ""}</div>
                        </div>

                        {wishlistButton}
                    </div>

                    <div className="d-flex flex-column flex-sm-row gap-2 mt-auto pt-3">
                        <Button variant="danger" className="px-4" disabled={adding} onClick={handleAddToCart}>
                            {addButtonText}
                        </Button>
                        <Button as={Link} to={`/product/${product.id}`} variant="outline-danger" className="px-4">
                            {t("view_details")}
                        </Button>
                    </div>

                    {errorText}
                </div>
            </div>
        )
    }

    return (
        <div className="border rounded bg-body h-100 d-flex flex-column">
            <Link to={`/product/${product.id}`} className="d-block border-bottom p-3">
                <div style={{ height: "200px" }}>{image}</div>
            </Link>

            <div className="p-3 d-flex flex-column flex-grow-1">
                <div className="d-flex justify-content-between align-items-start gap-2">
                    <div>
                        {price}
                        {rating}
                        <Link to={`/product/${product.id}`} className="text-muted text-decoration-none small d-block mt-2">
                            {product.name}
                        </Link>
                    </div>

                    {wishlistButton}
                </div>

                <div className="d-grid gap-2 mt-auto pt-3">
                    <Button variant="danger" disabled={adding} onClick={handleAddToCart}>
                        {addButtonText}
                    </Button>
                    <Button as={Link} to={`/product/${product.id}`} variant="outline-danger" className="px-4">
                        {t("view_details")}
                    </Button>
                </div>

                {errorText}
            </div>
        </div>
    )
}

export default ProductCard
