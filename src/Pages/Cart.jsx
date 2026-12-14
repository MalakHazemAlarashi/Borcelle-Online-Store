import { useState } from "react"
import { Container, Row, Col, Button, Form } from "react-bootstrap"
import { Link } from "react-router"
import { FiArrowLeft, FiLock, FiMessageSquare, FiTruck } from "react-icons/fi"
import ProductDetailLayout from "../Layouts/ProductDetailLayout"
import DiscountBanner from "../components/DiscountBanner"
import CouponBox from "../components/CouponBox"
import { useAuth } from "../Contexts/AuthContext"
import { useCart } from "../Contexts/CartContext"


const cartFeatures = [
    { icon: <FiLock />, title: "Secure payment", text: "Have you ever finally just" },
    { icon: <FiMessageSquare />, title: "Customer support", text: "Have you ever finally just" },
    { icon: <FiTruck />, title: "Free delivery", text: "Have you ever finally just" },
]


const formatPrice = (number) => "$" + Number(number.toFixed(2))

const Cart = () => {
    const { isLoggedIn } = useAuth()
    const { cartItems: allCartItems, cartLoaded, addToCart, removeFromCart, clearCart } = useCart()

    
    const cartItems = allCartItems.filter((item) => item.product)

    
    const [busyId, setBusyId] = useState(null)
    const [clearing, setClearing] = useState(false)
    const [errorMsg, setErrorMsg] = useState(null)

    const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

    
    const changeQuantity = async (item, newQuantity) => {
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

    const removeAll = async () => {
        setClearing(true)
        setErrorMsg(null)

        try {
            await clearCart()
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setClearing(false)
        }
    }

    return (
        <ProductDetailLayout>
            <Container className="my-4">
                <h4 className="fw-bold mb-3">My cart ({cartItems.length})</h4>

                {
                    errorMsg
                        ? <div className="alert alert-warning">{errorMsg}</div>
                        : <></>
                }

                {
                    !cartLoaded
                        ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                        : cartItems.length === 0
                            ? <div className="border rounded bg-body p-5 text-center">
                                <p className="text-muted">Your cart is empty.</p>
                                <Button as={Link} to="/shop" variant="danger">Start shopping</Button>
                            </div>
                            : <Row className="g-3">
                                <Col lg={9}>
                                    <div className="border rounded bg-body p-3">
                                        {
                                            cartItems.map((item) => (
                                                <div key={item.id} className="d-flex gap-3 py-3 border-bottom">
                                                    <Link
                                                        to={`/product/${item.product.id}`}
                                                        className="d-block border rounded p-1 flex-shrink-0"
                                                        style={{ width: "90px", height: "90px" }}
                                                    >
                                                        {
                                                            item.product.image
                                                                ? <img src={item.product.image} alt={item.product.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                                                                : <div className="bg-body-tertiary h-100 w-100"></div>
                                                        }
                                                    </Link>

                                                    <div className="flex-grow-1">
                                                        <div className="d-flex flex-column flex-sm-row justify-content-between gap-2">
                                                            <div>
                                                                <Link
                                                                    to={`/product/${item.product.id}`}
                                                                    className="fw-medium text-body text-decoration-none"
                                                                >
                                                                    {item.product.name}
                                                                </Link>
                                                                <div className="text-muted small">{formatPrice(item.product.price)} each</div>
                                                            </div>

                                                            <div className="text-sm-end">
                                                                <div className="fw-bold">{formatPrice(item.product.price * item.quantity)}</div>
                                                                <Form.Select
                                                                    size="sm"
                                                                    className="mt-2"
                                                                    style={{ width: "110px" }}
                                                                    value={item.quantity}
                                                                    disabled={busyId === item.id}
                                                                    onChange={(e) => changeQuantity(item, Number(e.target.value))}
                                                                >
                                                                    {
                                                                        Array.from({ length: Math.max(10, item.quantity) }, (_, index) => index + 1).map((number) => (
                                                                            <option key={number} value={number}>Qty: {number}</option>
                                                                        ))
                                                                    }
                                                                </Form.Select>
                                                            </div>
                                                        </div>

                                                        <Button
                                                            variant="outline-danger"
                                                            size="sm"
                                                            className="mt-2"
                                                            disabled={busyId === item.id}
                                                            onClick={() => removeItem(item)}
                                                        >
                                                            Remove
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))
                                        }

                                        <div className="d-flex justify-content-between pt-3">
                                            <Button as={Link} to="/shop" variant="danger" className="d-flex align-items-center gap-2">
                                                <FiArrowLeft /> Back to shop
                                            </Button>
                                            <Button variant="outline-danger" disabled={clearing} onClick={removeAll}>
                                                {clearing ? "Removing..." : "Remove all"}
                                            </Button>
                                        </div>
                                    </div>
                                </Col>

                                <Col lg={3}>
                                    <CouponBox variant="cart" />

                                    <div className="border rounded bg-body p-3">
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <span className="fw-bold">Total:</span>
                                            <span className="fw-bold fs-4">{formatPrice(total)}</span>
                                        </div>

                                        <Button as={Link} to="/checkout" variant="success" size="lg" className="w-100">
                                            Checkout
                                        </Button>

                                        {
                                            !isLoggedIn
                                                ? <div className="text-muted small text-center mt-2">You will log in at checkout.</div>
                                                : <></>
                                        }
                                    </div>
                                </Col>
                            </Row>
                }

                {
                    cartItems.length > 0
                        ? <Row className="g-3 mt-2">
                            {
                                cartFeatures.map((feature) => (
                                    <Col key={feature.title} xs={12} md={4}>
                                        <div className="d-flex align-items-center gap-3">
                                            <div
                                                className="d-flex align-items-center justify-content-center rounded-circle bg-body-tertiary border flex-shrink-0"
                                                style={{ width: "40px", height: "40px" }}
                                            >
                                                {feature.icon}
                                            </div>
                                            <div>
                                                <div className="small fw-medium">{feature.title}</div>
                                                <div className="small text-muted">{feature.text}</div>
                                            </div>
                                        </div>
                                    </Col>
                                ))
                            }
                        </Row>
                        : <></>
                }
            </Container>

            <DiscountBanner />
        </ProductDetailLayout>
    )
}

export default Cart
