import { useState, useEffect } from "react"
import { Row, Col, Form, Modal } from "react-bootstrap"
import { Link, Navigate } from "react-router"
import { FiCheck } from "react-icons/fi"
import CheckoutLayout from "../Layouts/CheckoutLayout"
import { useAuth } from "../Contexts/AuthContext"
import { useCart } from "../Contexts/CartContext"
import { OrderService, AddressService } from "../Services/Shopservice"
import CouponBox from "../components/CouponBox"
import BG from "../assets/BG.png"
import Syriatel from "../assets/Ellipse 11.png"
import MTN from "../assets/Ellipse 13.png"

const paymentMethods = [
    { id: "cash", label: "Cash", icon: null, paymentType: "CASH" },
    { id: "syriatel", label: "Syriatel", icon: Syriatel, paymentType: "SYRIATEL" },
    { id: "mtn", label: "MTN", icon: MTN, paymentType: "MTN" },
]

const formatPrice = (number) => "$" + Number(number.toFixed(2))

const Checkout = () => {
    const [selectedMethod, setSelectedMethod] = useState("cash")
    const [showSuccess, setShowSuccess] = useState(false)
    const [isPaid, setIsPaid] = useState(false)

    const [addresses, setAddresses] = useState([])
    const [selectedAddressId, setSelectedAddressId] = useState(null)
    const [addressesLoaded, setAddressesLoaded] = useState(false)
    const [placing, setPlacing] = useState(false)
    const [orderError, setOrderError] = useState(null)
    const [orderResult, setOrderResult] = useState(null)

    const { isLoggedIn } = useAuth()
    const { cartItems: allCartItems, cartLoaded, clearCart, removeFromCart, couponCode, removeCoupon } = useCart()

    const cartItems = allCartItems.filter((item) => item.product)

    useEffect(() => {
        if (!isLoggedIn) {
            return
        }

        const loadAddresses = async () => {
            try {
                const data = await AddressService.GetAddressesService()
                const list = Array.isArray(data.data) ? data.data : []
                setAddresses(list)

                const firstChoice = list.find((item) => item.is_default) || list[0]
                if (firstChoice) {
                    setSelectedAddressId(firstChoice.id)
                }
            } catch (err) {
                setOrderError(err.message)
            } finally {
                setAddressesLoaded(true)
            }
        }

        loadAddresses()
    }, [isLoggedIn])

    if (!isLoggedIn) {
        return <Navigate to="/login" replace state={{ from: "/checkout" }} />

    }

    const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

    const handleConfirm = async () => {
        setOrderError(null)

        if (selectedAddressId === null) {
            setOrderError("Please choose a delivery address.")
            return
        }

        if (cartItems.length === 0) {
            setOrderError("Your cart is empty.")
            return
        }

        setPlacing(true)

        try {
            const brokenItems = allCartItems.filter((item) => !item.product)
            for (const item of brokenItems) {
                await removeFromCart(item.id)
            }

            const method = paymentMethods.find((item) => item.id === selectedMethod)
            const order = { payment_type: method.paymentType, address_id: selectedAddressId }

            if (couponCode !== "") {
                order.coupon_code = couponCode
            }

            const orderData = await OrderService.PlaceOrderService(order)
            setOrderResult(orderData.data)

            await clearCart()
            removeCoupon()

            setIsPaid(true)
            setShowSuccess(true)
        } catch (err) {
            setOrderError(err.message)
        } finally {
            setPlacing(false)
        }
    }

    return (
        <CheckoutLayout>
            <Row className="g-0">
                <Col md={6}
                    className="p-4 p-md-5"
                    style={{
                        backgroundImage: `linear-gradient(rgba(40,0,10,0.75), rgba(40,0,10,0.75)), url(${BG})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        color: "white",
                    }}
                >

                    <h3 className="fw-bold">Payment Method</h3>
                    <p className="text-white-50 mb-4">Pick your payment method</p>

                    {paymentMethods.map((method) => (
                        <div key={method.id} className="d-flex align-items-center justify-content-between mb-4">
                            <div className="d-flex align-items-center gap-3">
                                {method.icon ? (
                                    <img src={method.icon} alt={method.label} style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
                                ) : <></>}
                                <span>{method.label}</span>
                            </div>
                            <Form.Check
                                type="radio"
                                name="paymentMethod"
                                checked={selectedMethod === method.id}
                                onChange={() => setSelectedMethod(method.id)}
                            />
                        </div>
                    ))}

                    <CouponBox variant="checkout" />

                    <div className="d-flex justify-content-between align-items-center mt-5 mb-2">
                        <p className="mb-0">Delivery Address</p>
                        <Link to="/profile/addresses" className="small text-white">Manage addresses</Link>
                    </div>

                    {
                        !addressesLoaded
                            ? <div className="py-3"><span className="spinner-border spinner-border-sm"></span></div>
                            : addresses.length === 0
                                ? <div className="small text-white-50">
                                    You have no saved address. <Link to="/profile/addresses" className="text-white">Add an address</Link> first, then come back to pay.
                                </div>
                                : addresses.map((item) => (
                                    <div
                                        key={item.id}
                                        className="d-flex justify-content-between align-items-start gap-3 p-3 mb-2 rounded"
                                        style={{
                                            border: "1px solid rgba(255,255,255,0.3)",
                                            backgroundColor: selectedAddressId === item.id ? "rgba(255,255,255,0.15)" : "transparent",
                                            cursor: "pointer",
                                        }}
                                        onClick={() => setSelectedAddressId(item.id)}
                                    >
                                        <div className="small">
                                            <div className="fw-bold">{item.name} - {item.phone}</div>
                                            <div className="text-white-50">
                                                {item.city ? item.city + ", " : ""}{item.neighborhood}, {item.street}, {item.building}
                                            </div>
                                        </div>
                                        <Form.Check
                                            type="radio"
                                            name="deliveryAddress"
                                            checked={selectedAddressId === item.id}
                                            onChange={() => setSelectedAddressId(item.id)}
                                        />
                                    </div>
                                ))
                    }

                    {isPaid ? (
                        <Link to="/orders" className="btn btn-outline-light w-100 mt-4">
                            View ordered items
                        </Link>
                    ) : <></>}
                </Col>

                <Col md={6} className="p-4 p-md-5 bg-body">
                    {
                        !cartLoaded
                            ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                            : cartItems.length === 0
                                ? <div className="text-center py-5">
                                    <p className="text-muted">Your cart is empty.</p>
                                    <Link to="/shop" className="btn btn-danger">Back to shop</Link>
                                </div>
                                : <>
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="d-flex align-items-center gap-3 mb-4">
                                            <div className="border rounded p-1 flex-shrink-0" style={{ width: "60px", height: "60px" }}>
                                                {
                                                    item.product.image
                                                        ? <img src={item.product.image} alt={item.product.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                                                        : <div className="bg-body-tertiary h-100 w-100"></div>
                                                }
                                            </div>
                                            <div className="flex-grow-1" style={{ minWidth: 0 }}>
                                                <div className="fw-bold">{item.product.name}</div>
                                                <div className="text-muted small">
                                                    {formatPrice(item.product.price)} each
                                                    <span className="d-sm-none"> × {item.quantity}</span>
                                                </div>
                                            </div>
                                            <div className="border rounded px-2 d-none d-sm-block">{item.quantity}</div>
                                            <div className="fw-bold text-nowrap" style={{ color: "var(--pink-color)" }}>{formatPrice(item.product.price * item.quantity)}</div>
                                        </div>
                                    ))}

                                    <div className="d-flex justify-content-between mt-5 pt-3 border-top fw-bold fs-5">
                                        <span>Total</span><span style={{ color: "var(--pink-color)" }}>{formatPrice(total)}</span>
                                    </div>

                                    {
                                        orderError
                                            ? <div className="text-danger small mt-3">{orderError}</div>
                                            : <></>
                                    }

                                    <button
                                        className="btn w-100 text-white mt-3 py-2"
                                        style={{ backgroundColor: "var(--pink-color)" }}
                                        disabled={placing || selectedAddressId === null}
                                        onClick={handleConfirm}
                                    >
                                        {placing ? "Placing order..." : "Confirm Payment"}
                                    </button>
                                </>
                    }
                </Col>

            </Row>

            <Modal show={showSuccess} onHide={() => setShowSuccess(false)} centered>
                <Modal.Header closeButton style={{ backgroundColor: "var(--pink-color)" }} />
                <Modal.Body className="text-center py-4">
                    <div
                        className="d-flex align-items-center justify-content-center mx-auto mb-3"
                        style={{ width: "80px", height: "80px", backgroundColor: "#3ddc84", borderRadius: "50%" }}
                    >
                        <FiCheck color="white" size={40} />
                    </div>
                    <p>you have successfully paid for your order</p>
                    {
                        orderResult
                            ? <div className="text-muted small">
                                <div>Order number: {orderResult.id}</div>
                                {
                                    Number(orderResult.discount) > 0
                                        ? <div>Discount: -{formatPrice(Number(orderResult.discount))}</div>
                                        : <></>
                                }
                                <div className="fw-bold">Total paid: {formatPrice(Number(orderResult.grand_total))}</div>
                            </div>
                            : <></>
                    }
                </Modal.Body>
                <Modal.Footer className="border-0 pt-0">
                    <button
                        className="btn w-100 text-white"
                        style={{ backgroundColor: "var(--pink-color)" }}
                        onClick={() => setShowSuccess(false)}
                    >
                        Continue
                    </button>
                </Modal.Footer>
            </Modal>
        </CheckoutLayout>
    )
}

export default Checkout