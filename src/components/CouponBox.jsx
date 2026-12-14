import { useState } from "react"
import { Form } from "react-bootstrap"
import { FiRefreshCw } from "react-icons/fi"
import { useCart } from "../Contexts/CartContext"



const CouponBox = ({ variant = "cart" }) => {
    const { couponCode, applyCoupon, removeCoupon } = useCart()

    
    const [text, setText] = useState("")

    const isCheckout = variant === "checkout"

    const handleApply = () => {
        if (text.trim() === "") {
            return
        }

        applyCoupon(text)
        setText("")
    }

    
    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleApply()
        }
    }

    const content = couponCode
        ? <div>
            <div className="d-flex justify-content-between align-items-center gap-2">
                <span>Coupon: <strong>{couponCode}</strong></span>
                <button
                    type="button"
                    className={"btn btn-sm " + (isCheckout ? "btn-outline-light" : "btn-outline-danger")}
                    onClick={removeCoupon}
                >
                    Remove
                </button>
            </div>
            <div className={"small mt-2 " + (isCheckout ? "text-white-50" : "text-muted")}>
                The discount is calculated when you pay.
            </div>
        </div>
        : <div className="d-flex gap-2">
            <Form.Control
                type="text"
                placeholder="Add coupon"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            {
                isCheckout
                    ? <button type="button" className="btn btn-light d-flex align-items-center gap-2 px-3" style={{ color: "var(--pink-color)" }} onClick={handleApply}>
                        <FiRefreshCw /> Check
                    </button>
                    : <button type="button" className="btn btn-outline-danger px-3" onClick={handleApply}>
                        Apply
                    </button>
            }
        </div>

    if (isCheckout) {
        return (
            <div>
                <p className="mt-5 mb-2">Discount Code</p>
                {content}
            </div>
        )
    }

    return (
        <div className="border rounded bg-body p-3 mb-3">
            <div className="mb-2">Have a coupon?</div>
            {content}
        </div>
    )
}

export default CouponBox
