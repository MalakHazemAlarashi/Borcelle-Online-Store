import { useState, useEffect } from "react"
import { Modal, Button, Form } from "react-bootstrap"
import { useTranslation } from "react-i18next"
import { AdminService } from "../Services/Adminservice"
import { ORDER_STATUSES } from "../Config/OrderStatuses"


const formatPrice = (number) => "$" + Number(Number(number).toFixed(2))




const OrderDetailsModal = ({ orderId, onStatusSaved, onClose }) => {
    const { t } = useTranslation()

    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    const [statusNumber, setStatusNumber] = useState("")
    const [saving, setSaving] = useState(false)
    const [saveError, setSaveError] = useState(null)

    useEffect(() => {
        const loadOrder = async () => {
            try {
                const data = await AdminService.GetOrderDetailsService(orderId)
                setOrder(data.data)

                
                const current = ORDER_STATUSES.find((status) => status.name === data.data.status)
                setStatusNumber(current ? String(current.number) : "")
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadOrder()
    }, [orderId])

    const currentStatus = order ? ORDER_STATUSES.find((status) => status.name === order.status) : null

    
    const statusText = (status) => t("status_" + status.toLowerCase(), { defaultValue: status })

    const handleSaveStatus = async () => {
        setSaving(true)
        setSaveError(null)

        try {
            await AdminService.UpdateOrderStatusService(orderId, Number(statusNumber))
            onStatusSaved()
        } catch (err) {
            setSaveError(err.message)
            setSaving(false)
        }
    }

    
    const saveDisabled = saving || statusNumber === "" || (currentStatus && Number(statusNumber) === currentStatus.number)

    return (
        <Modal show={true} onHide={onClose} size="lg" scrollable centered>
            <Modal.Header>
                <Modal.Title>{t("dash_order_number", { id: orderId })}</Modal.Title>
                
                <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={onClose}></button>
            </Modal.Header>
            <Modal.Body>
                {
                    loading
                        ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                        : errorMsg
                            ? <p className="text-danger text-center py-4 mb-0">{errorMsg}</p>
                            : <>
                                
                                <div className="row g-3 mb-4">
                                    <div className="col-12 col-md-6">
                                        <h6 className="fw-bold">{t("dash_customer")}</h6>
                                        <p className="mb-1">#{order.customer.id}</p>
                                        <p className="mb-1 text-muted">
                                            {t("dash_payment")}: {statusText(order.payment_type)} - {statusText(order.payment_status)}
                                        </p>
                                        <p className="mb-0 text-muted">
                                            {t("dash_status")}: <span className="fw-bold text-body">{statusText(order.status)}</span>
                                        </p>
                                        {
                                            order.coupon
                                                ? <p className="mb-0 text-muted">{t("dash_coupon")}: {order.coupon.code} ({order.coupon.discount}%)</p>
                                                : <></>
                                        }
                                    </div>

                                    <div className="col-12 col-md-6">
                                        <h6 className="fw-bold">{t("dash_address")}</h6>
                                        {
                                            order.address
                                                ? <>
                                                    <p className="mb-1">{order.address.name} - {order.address.phone}</p>
                                                    <p className="mb-0 text-muted">
                                                        {order.address.city}, {order.address.neighborhood}, {order.address.street}, {order.address.building}
                                                    </p>
                                                </>
                                                : <p className="mb-0 text-muted">{t("dash_no_address")}</p>
                                        }
                                    </div>
                                </div>

                                {
                                    order.comment
                                        ? <p className="mb-4"><span className="fw-bold">{t("dash_comment")}:</span> {order.comment}</p>
                                        : <></>
                                }

                                
                                <h6 className="fw-bold">{t("dash_products")}</h6>
                                {
                                    order.orderProducts && order.orderProducts.length > 0
                                        ? <div className="border rounded mb-4">
                                            {
                                                order.orderProducts.map((item) => (
                                                    <div key={item.id} className="d-flex align-items-center gap-3 p-2 border-bottom">
                                                        {
                                                            item.product && item.product.image
                                                                ? <img
                                                                    src={item.product.image}
                                                                    alt={item.product.name}
                                                                    width="56"
                                                                    height="56"
                                                                    className="rounded"
                                                                    style={{ objectFit: "cover" }}
                                                                />
                                                                : <></>
                                                        }
                                                        <div className="flex-grow-1">
                                                            <div>{item.product ? item.product.name : "-"}</div>
                                                            <small className="text-muted">{item.quantity} × {formatPrice(item.price)}</small>
                                                        </div>
                                                        <div className="fw-bold">{formatPrice(item.quantity * item.price)}</div>
                                                    </div>
                                                ))
                                            }
                                        </div>
                                        : <p className="text-muted">{t("dash_no_products")}</p>
                                }

                                
                                <div className="ms-auto mb-4" style={{ maxWidth: "260px" }}>
                                    <div className="d-flex justify-content-between">
                                        <span className="text-muted">{t("dash_subtotal")}</span>
                                        <span>{formatPrice(order.subtotal)}</span>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <span className="text-muted">{t("dash_discount")}</span>
                                        <span>{formatPrice(order.discount)}</span>
                                    </div>
                                    <div className="d-flex justify-content-between">
                                        <span className="text-muted">{t("dash_shipping")}</span>
                                        <span>{formatPrice(order.shipping)}</span>
                                    </div>
                                    <div className="d-flex justify-content-between fw-bold border-top pt-1 mt-1">
                                        <span>{t("dash_total")}</span>
                                        <span>{formatPrice(order.grand_total)}</span>
                                    </div>
                                </div>

                                
                                <div className="border-top pt-3">
                                    <Form.Label className="fw-bold" htmlFor="order-status-select">{t("dash_change_status")}</Form.Label>
                                    <div className="d-flex gap-2">
                                        <Form.Select
                                            id="order-status-select"
                                            value={statusNumber}
                                            onChange={(e) => setStatusNumber(e.target.value)}
                                        >
                                            {
                                                
                                                currentStatus
                                                    ? <></>
                                                    : <option value="" disabled>{order.status}</option>
                                            }
                                            {
                                                ORDER_STATUSES.map((status) => (
                                                    <option key={status.number} value={status.number}>{statusText(status.name)}</option>
                                                ))
                                            }
                                        </Form.Select>
                                        <Button
                                            className="text-white text-nowrap"
                                            style={{ backgroundColor: "var(--pink-color)", borderColor: "var(--pink-color)" }}
                                            disabled={saveDisabled}
                                            onClick={handleSaveStatus}
                                        >
                                            {saving ? t("dash_saving") : t("dash_save")}
                                        </Button>
                                    </div>
                                    {
                                        saveError
                                            ? <p className="text-danger small mt-2 mb-0">{saveError}</p>
                                            : <></>
                                    }
                                </div>
                            </>
                }
            </Modal.Body>
            <Modal.Footer>
                <Button variant="soft" onClick={onClose}>{t("dash_close")}</Button>
            </Modal.Footer>
        </Modal>
    )
}

export default OrderDetailsModal
