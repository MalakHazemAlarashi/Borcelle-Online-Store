import { useState } from "react"
import { Modal, Button, Form } from "react-bootstrap"
import { Link } from "react-router"
import { OrderService } from "../Services/Shopservice"

const cancelableStatuses = ["PENDING", "ACCEPTED"]

const statusColors = { PENDING: "warning", ACCEPTED: "primary", CANCELED: "danger" }

const formatPrice = (number) => "$" + Number(Number(number).toFixed(2))

const prettyText = (text) => text.charAt(0) + text.slice(1).toLowerCase()

const OrderCard = ({ order, onCanceled }) => {
    const [open, setOpen] = useState(false)
    const [details, setDetails] = useState(null)
    const [detailsLoading, setDetailsLoading] = useState(false)
    const [detailsError, setDetailsError] = useState(null)

    const [showCancel, setShowCancel] = useState(false)
    const [reason, setReason] = useState("")
    const [cancelling, setCancelling] = useState(false)
    const [cancelError, setCancelError] = useState(null)
    const [cancelDone, setCancelDone] = useState(false)

    const canCancel = cancelableStatuses.includes(order.status)
    const statusColor = statusColors[order.status] || "secondary"

    const handleToggleDetails = async () => {
        if (open) {
            setOpen(false)
            return
        }

        setOpen(true)

        if (details) {
            return
        }

        setDetailsLoading(true)
        setDetailsError(null)

        try {
            const data = await OrderService.GetOrderService(order.id)
            setDetails(data.data)
        } catch (err) {
            setDetailsError(err.message)
        } finally {
            setDetailsLoading(false)
        }
    }

    const handleCancel = async () => {
        if (reason.trim() === "") {
            setCancelError("Please write the reason for canceling.")
            return
        }

        setCancelling(true)
        setCancelError(null)

        try {
            await OrderService.CancelOrderService(order.id, reason.trim())

            onCanceled(order.id, reason.trim())
            setShowCancel(false)
            setReason("")
            setCancelDone(true)
        } catch (err) {
            setCancelError(err.message)
        } finally {
            setCancelling(false)
        }
    }

    const handleCloseCancel = () => {
        setShowCancel(false)
        setCancelError(null)
    }

    const address = details ? details.address : null

    return (
        <div className="border rounded bg-body p-3 p-md-4 mb-3">

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                <h6 className="fw-bold mb-0">Order #{order.id}</h6>
                <span className={"badge text-bg-" + statusColor}>{prettyText(order.status)}</span>
            </div>

            <div className="row g-2 mt-2 small text-muted">
                <div className="col-6 col-md-3">Payment: <span className="text-body">{prettyText(order.payment_type)}</span></div>
                <div className="col-6 col-md-3">Payment status: <span className="text-body">{prettyText(order.payment_status)}</span></div>
                <div className="col-6 col-md-3">Shipping: <span className="text-body">{formatPrice(order.shipping)}</span></div>
                <div className="col-6 col-md-3">Total: <span className="text-body fw-bold">{formatPrice(order.grand_total)}</span></div>
            </div>

            {
                order.status === "CANCELED" && order.comment
                    ? <p className="small text-muted mt-2 mb-0">Cancel reason: <span className="text-body">{order.comment}</span></p>
                    : <></>
            }

            {
                cancelDone
                    ? <div className="alert alert-success py-2 mt-3 mb-0">The order was canceled.</div>
                    : <></>
            }

            <div className="d-flex gap-2 mt-3">
                <Button variant="outline-secondary" size="sm" onClick={handleToggleDetails}>
                    {open ? "Hide details" : "View details"}
                </Button>

                {
                    canCancel
                        ? <Button variant="outline-danger" size="sm" onClick={() => setShowCancel(true)}>
                            Cancel order
                        </Button>
                        : <></>
                }
            </div>

            {
                open
                    ? <div className="border-top mt-3 pt-3">
                        {
                            detailsLoading
                                ? <div className="text-center py-3"><span className="spinner-border spinner-border-sm" style={{ color: "var(--pink-color)" }}></span></div>
                                : detailsError
                                    ? <p className="text-danger mb-0">{detailsError}</p>
                                    : details
                                        ? <>
                                            <h6 className="fw-bold">Products</h6>
                                            {
                                                (details.orderProducts || []).map((item) => (
                                                    <div key={item.id} className="d-flex align-items-center gap-3 mb-3">
                                                        <div className="border rounded p-1 flex-shrink-0" style={{ width: "60px", height: "60px" }}>
                                                            {
                                                                item.product && item.product.image
                                                                    ? <img src={item.product.image} alt={item.product.name} className="w-100 h-100" style={{ objectFit: "contain" }} />
                                                                    : <></>
                                                            }
                                                        </div>
                                                        <div className="flex-grow-1">
                                                            {
                                                                item.product
                                                                    ? <Link to={`/product/${item.product.id}`} className="text-body text-decoration-none">
                                                                        {item.product.name}
                                                                    </Link>
                                                                    : <span className="text-muted">Product no longer available</span>
                                                            }
                                                            <div className="small text-muted">{item.quantity} x {formatPrice(item.price)}</div>
                                                        </div>
                                                        <div className="fw-bold">{formatPrice(item.price * item.quantity)}</div>
                                                    </div>
                                                ))
                                            }

                                            <div className="border-top pt-3 small">
                                                <div className="d-flex justify-content-between"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
                                                {
                                                    order.discount > 0
                                                        ? <div className="d-flex justify-content-between"><span>Discount</span><span>-{formatPrice(order.discount)}</span></div>
                                                        : <></>
                                                }
                                                <div className="d-flex justify-content-between"><span>Shipping</span><span>{formatPrice(order.shipping)}</span></div>
                                                <div className="d-flex justify-content-between fw-bold fs-6 mt-1"><span>Total</span><span>{formatPrice(order.grand_total)}</span></div>
                                            </div>

                                            {
                                                address
                                                    ? <div className="mt-3">
                                                        <h6 className="fw-bold">Delivery address</h6>
                                                        <p className="small text-muted mb-0">
                                                            {address.name} - {address.phone}<br />
                                                            {address.city ? address.city + ", " : ""}{address.neighborhood}, {address.street}, {address.building}<br />
                                                            Zip code: {address.zip_code}
                                                        </p>
                                                    </div>
                                                    : <></>
                                            }
                                        </>
                                        : <></>
                        }
                    </div>
                    : <></>
            }

            <Modal show={showCancel} onHide={handleCloseCancel} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Cancel order #{order.id}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>Are you sure you want to cancel this order? Please write the reason:</p>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                    />
                    {
                        cancelError
                            ? <p className="text-danger small mt-2 mb-0">{cancelError}</p>
                            : <></>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="soft" onClick={handleCloseCancel}>Keep the order</Button>
                    <Button variant="danger" disabled={cancelling} onClick={handleCancel}>
                        {cancelling ? "Canceling..." : "Yes, cancel the order"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    )
}

export default OrderCard