import { useState } from "react"
import { useNavigate, useLocation } from "react-router"
import AuthLayout from "../../Layouts/AuthLayout"
import { FaPhone } from "react-icons/fa";
import { AuthService } from "../../Services/AuthService";

const Login = () => {

    const navigateTo = useNavigate()
    const location = useLocation()
    const justRegistered = location.state?.registered
    
    const comeBackTo = location.state?.from
    const [phoneNumber, setPhoneNumber] = useState('')
    const [errorMsg, setErrorMsg] = useState(null)
    const [loading, setLoading] = useState(false)


    const handleFormSubmit = async (e) => {
        e.preventDefault()
        setErrorMsg(null)
        setLoading(true)

        try {
            await AuthService.LoginService(phoneNumber)
            localStorage.setItem("phoneNumber", phoneNumber)

            navigateTo('/verify', { state: { phoneNumber: phoneNumber, from: comeBackTo } })
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout>
            <div
                style={{
                    width: "75%",
                    maxWidth: "480px"
                }}
            >
                <h3 className="pb-4">Welcome!</h3>
                <p className="text-muted pb-2">Please Log in to continue</p>

                {
                    justRegistered
                        ? <div className="alert alert-success">Account created! Enter your phone number to log in.</div>
                        : <></>
                }

                <form onSubmit={handleFormSubmit}>
                    <div className="mb-3 position-relative">

                        <input
                            type="text"
                            className={
                                errorMsg
                                    ? "form-control border border-danger pb-5"
                                    : "form-control "
                            }
                            placeholder="Add number"
                            style={{ height: "50px" }}
                            onInput={(e) => {
                                setPhoneNumber(e.target.value);
                            }}
                        />

                        <FaPhone className="phone-icon" style={{ color: "var(--pink-color)" }} />

                    </div>

                    {
                        phoneNumber.length !== 0 && phoneNumber.length < 8
                            ? <div className="text-danger mb-2">Please enter at least 8 digits</div>
                            : <></>
                    }

                    {
                        errorMsg
                            ? <div className="alert alert-warning">{errorMsg}</div>
                            : <></>
                    }

                    <button
                        type="submit"
                        className="btn text-white w-100"
                        style={{
                            backgroundColor: "var(--pink-color)",
                            border: "var(--pink-color)"
                        }}

                        disabled={loading || phoneNumber.length < 8}
                    >
                        {
                            loading
                                ? (
                                    <>
                                        <span
                                            className="spinner-border spinner-border-sm me-2"
                                            aria-hidden="true"
                                        ></span>
                                        Submitting...
                                    </>
                                ) : <>Log in</>
                        }
                    </button>
                </form>
            </div>
        </AuthLayout>
    )
}

export default Login
