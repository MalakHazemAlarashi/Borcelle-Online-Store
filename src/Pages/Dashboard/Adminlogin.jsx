import { useState } from "react"
import { Navigate, useNavigate } from "react-router"
import { useTranslation } from "react-i18next"
import B2 from "../../assets/B2.png"
import LanguageSwitcher from "../../components/LanguageSwitcher"
import ThemeSwitcher from "../../components/ThemeSwitcher"
import { useAdminAuth } from "../../Contexts/Adminauthcontext"
import { AdminService } from "../../Services/Adminservice"

const AdminLogin = () => {
    const { t } = useTranslation()
    const navigateTo = useNavigate()
    const { isAdminLoggedIn, adminLogin } = useAdminAuth()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errorMsg, setErrorMsg] = useState(null)
    const [loading, setLoading] = useState(false)

    
    if (isAdminLoggedIn) {
        return <Navigate to="/dashboard" replace />
    }

    const handleFormSubmit = async (e) => {
        e.preventDefault()
        setErrorMsg(null)
        setLoading(true)

        try {
            const data = await AdminService.LoginService(email, password)

            
            const { token, ...adminInfo } = data
            adminLogin(token, adminInfo)

            navigateTo("/dashboard")
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-vh-100 d-flex flex-column">

            
            <div className="d-flex gap-3 p-3 text-muted" style={{ marginInlineStart: "auto" }}>
                <LanguageSwitcher className="text-muted" />
                <ThemeSwitcher className="text-muted" />
            </div>

            <div className="flex-grow-1 d-flex align-items-center justify-content-center p-3">
                <div className="bg-body border rounded p-4 w-100" style={{ maxWidth: "420px" }}>
                    <img src={B2} alt="Borcelle" className="logo-img mb-3" style={{ height: "40px" }} />

                    <h4 className="mb-1">{t("dash_admin_login")}</h4>
                    <p className="text-muted mb-4">{t("dash_login_subtitle")}</p>

                    <form onSubmit={handleFormSubmit}>
                        <div className="mb-3">
                            <label className="form-label">{t("dash_email")}</label>
                            <input
                                type="email"
                                className="form-control"
                                style={{ height: "46px" }}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">{t("dash_password")}</label>
                            <input
                                type="password"
                                className="form-control"
                                style={{ height: "46px" }}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {
                            errorMsg
                                ? <div className="alert alert-warning">{errorMsg}</div>
                                : <></>
                        }

                        <button
                            type="submit"
                            className="btn text-white w-100"
                            style={{ backgroundColor: "var(--pink-color)", border: "var(--pink-color)" }}
                            disabled={loading || email === "" || password === ""}
                        >
                            {
                                loading
                                    ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                                            {t("dash_logging_in")}
                                        </>
                                    ) : <>{t("dash_log_in")}</>
                            }
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AdminLogin
