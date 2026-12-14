import { useState } from "react"
import { Offcanvas, Button } from "react-bootstrap"
import { Link } from "react-router"
import { FiMinus, FiPlus, FiTrash2 } from "react-icons/fi"
import { useCart } from "../Contexts/CartContext"

const formatPrice = (number) => "$" + Number(number.toFixed(2))

const CartMenu = ({ show, onClose }) => {
    const { cartItems, addToCart, removeFromCart } = useCart()

    const [busyId, setBusyId] = useState(null)
    const [errorMsg, setErrorMsg] = useState(null)

    
    const validItems = cartItems.filter((item) => item.product)

    const subtotal = validItems.reduce((total, item) => total + item.product.price * item.quantity, 0)

    const changeQuantity = async (item, newQuantity) => {
        if (newQuantity < 1) {
            return
        }

        setBusyId(item.id)
        setErrorMsg(null)

        try {
            await addToCart(item.product, newQuantity)
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setBusyId(null)
        }
    }

    const removeItem = async (item) => {
        setBusyId(item.id)
        setErrorMsg(null)

        try {
            await removeFromCart(item.id)
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setBusyId(null)
        }
    }

    return (
        <Offcanvas show={show} onHide={onClose} placement="end">
            <Offcanvas.Header closeButton>
                <Offcanvas.Title className="fw-bold">Your Shopping Bag</Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body className="d-flex flex-column pt-0">
                {
                    validItems.length === 0
                        ? <p className="text-muted text-center my-auto">Your cart is empty.</p>
                        : <>
                            <div className="flex-grow-1 overflow-auto">
                                {
                                    validItems.map((item) => (
                                        <div key={item.id} className="d-flex gap-3 py-3 ps-3 border-top">
                                            <Link
                                                to={`/product/${item.product.id}`}
                                                onClick={onClose}
                                                className="position-relative flex-shrink-0"
                                                style={{ width: "80px", height: "80px" }}
                                            >
                                                {
                                                    item.product.image
                                                        ? <img src={item.product.image} alt={item.product.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                                                        : <div className="bg-body-tertiary h-100 w-100"></div>
                                                }
                                                <span
                                                    className="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-body border"
                                                    style={{ color: "var(--pink-color)", borderColor: "var(--pink-color)" }}
                                                >
                                                    {item.quantity}
                                                </span>
                                            </Link>

                                            <div className="flex-grow-1">
                                                <div className="d-flex justify-content-between gap-2">
                                                    <div>
                                                        <div className="fw-semibold">{item.product.name}</div>
                                                        <div className="text-muted small">{formatPrice(item.product.price)} each</div>
                                                    </div>
                                                    <div className="fw-bold text-nowrap" style={{ color: "var(--pink-color)" }}>
                                                        {formatPrice(item.product.price * item.quantity)}
                                                    </div>
                                                </div>

                                                <div className="d-flex align-items-center gap-2 mt-2">
                                                    <div className="d-flex align-items-center border rounded">
                                                        <Button
                                                            variant="soft"
                                                            size="sm"
                                                            disabled={busyId === item.id || item.quantity <= 1}
                                                            onClick={() => changeQuantity(item, item.quantity - 1)}
                                                        >
                                                            <FiMinus />
                                                        </Button>
                                                        <span className="px-3">{item.quantity}</span>
                                                        <Button
                                                            variant="soft"
                                                            size="sm"
                                                            disabled={busyId === item.id}
                                                            onClick={() => changeQuantity(item, item.quantity + 1)}
                                                        >
                                                            <FiPlus />
                                                        </Button>
                                                    </div>

                                                    <Button
                                                        variant="outline-danger"
                                                        size="sm"
                                                        disabled={busyId === item.id}
                                                        onClick={() => removeItem(item)}
                                                    >
                                                        <FiTrash2 />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>

                            <div className="border-top pt-3">
                                {
                                    errorMsg
                                        ? <div className="text-danger small mb-2">{errorMsg}</div>
                                        : <></>
                                }

                                <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
                                    <span>SubTotal :</span>
                                    <span style={{ color: "var(--pink-color)" }}>{formatPrice(subtotal)}</span>
                                </div>

                                <div className="d-grid gap-2">
                                    <Button as={Link} to="/checkout" variant="danger" size="lg" onClick={onClose}>
                                        Checkout
                                    </Button>
                                    <Button as={Link} to="/cart" variant="outline-danger" onClick={onClose}>
                                        View full cart
                                    </Button>
                                </div>
                            </div>
                        </>
                }
            </Offcanvas.Body>
        </Offcanvas>
    )
}

export default CartMenu
