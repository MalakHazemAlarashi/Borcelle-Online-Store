import AuthLayout from "../../Layouts/AuthLayout";
import {  useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router"
import { AuthService } from "../../Services/AuthService"
import { useAuth } from "../../Contexts/AuthContext"
import { GuestFavourites } from "../../Services/GuestFavourites"
import { useCart } from "../../Contexts/CartContext"
import OtpInput from "react-otp-input";

const Verify = () => {
    const location = useLocation()
    const navigateTo = useNavigate()
    const phoneNumber = location.state?.phoneNumber || localStorage.getItem("phoneNumber")
    const { login } = useAuth()
    const { moveGuestCartToAccount } = useCart()
    
    const goToAfterLogin = location.state?.from || "/"


    const [secondsLeft, setSecondsLeft] = useState(55)
    const [errorMsg, setErrorMsg] = useState(null)
    const [loading, setLoading] = useState(false)
    const [otp, setOtp] = useState("")

    useEffect(() => {
        if (secondsLeft === 0) return

        const timer = setInterval(() => {
            setSecondsLeft((prev) => prev - 1)
        }, 1000)

        return () => clearInterval(timer)
    }, [secondsLeft])

  
    const handleVerifyClick = async () => {
        setErrorMsg(null)

        if (otp.length !== 5) {
            setErrorMsg("Please enter the complete verification code.")
            return
        }

        setLoading(true)

        try {
            const data = await AuthService.VerifyService(phoneNumber, otp)

            const profile = data.customer || data.user || data

            const pending = JSON.parse(localStorage.getItem("pending_registration")) || {}
            const samePerson = pending.phone === phoneNumber

            login(data.token, {
                name: profile.name || (samePerson ? pending.name : ""),
                email: profile.email || (samePerson ? pending.email : ""),
                phone: profile.phone || phoneNumber,
                photo: profile.image || null
            })

            localStorage.removeItem("pending_registration")
            await GuestFavourites.moveToAccount()
            await moveGuestCartToAccount()
            navigateTo(goToAfterLogin)

        } catch (err) {
            setErrorMsg(err.message)
            setOtp("")
        } finally {
            setLoading(false)
        }
    }

    const handleResendClick = async () => {
        try {
            await AuthService.ResendService(phoneNumber)
            setSecondsLeft(55)
        } catch (err) {
            setErrorMsg(err.message)
        }
    }

    return (
        <AuthLayout>
            <div style={{ width: "75%", maxWidth: "480px" }}>
                <h3 className=" ">Verification</h3>
                <p className="text-muted py-4">Enter the code we send to : {phoneNumber}</p>

                <OtpInput
                    value={otp}
                    onChange={(value) => {
                        setOtp(value)
                        setErrorMsg(null)
                    }}
                    numInputs={5}
                    inputType="tel"
                    shouldAutoFocus
                    renderInput={(props) => (
                        <input
                            {...props}
                            disabled={loading}
                        />
                    )}
                    containerStyle={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "12px"
                    }}
                    inputStyle={{
                        width: "100%",
                        height: "60px",
                        border: "1px solid #dee2e6",
                        borderRadius: "8px",
                        textAlign: "center",
                        fontSize: "24px",
                        fontWeight: "600",
                        outline: "none"
                    }}
                />

                {
                    errorMsg
                        ? <div className="alert alert-warning">{errorMsg}</div>
                        : <></>
                }

                <div className="justify-content-center d-flex flex-column align-items-center">
                    <p className="text-muted pt-5">
                        Didn't receive code ? <span style={{ color: "var(--pink-color)" }}>00:{String(secondsLeft).padStart(2, "0")}</span>
                    </p>

                    <button
                        className="btn mb-3 text-decoration-none"
                        style={{ color: "var(--pink-color)", background: "none", border: "none" }}
                        disabled={secondsLeft > 0}
                        onClick={handleResendClick}
                    >
                        Resend Code
                    </button>

                    <button
                        className="btn w-100 mt-4 text-white mb-3"
                        style={{ backgroundColor: "var(--pink-color)" }}
                        disabled={loading}
                        onClick={handleVerifyClick}
                    >
                        {
                            loading
                                ? <><span className="spinner-border spinner-border-sm me-2"></span>Verifying...</>
                                : <>Verify</>
                        }
                    </button>
                </div>

                <div className="d-flex align-items-center my-4">
                    <div className="flex-grow-1 border-bottom"></div>
                    <span className="px-3 text-muted small">OR</span>
                    <div className="flex-grow-1 border-bottom"></div>
                </div>
                <button className=" btn w-100 text-body px-4" style={{ borderColor: "var(--pink-color)" }} onClick={() => navigateTo('/login')}>Go Back</button>
            </div>
        </AuthLayout>
    )
}

export default Verify
