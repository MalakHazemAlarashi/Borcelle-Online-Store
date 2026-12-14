import { Offcanvas } from "react-bootstrap"
import { Link } from "react-router"
import { useTranslation } from "react-i18next"
import { FaUserCircle } from "react-icons/fa"
import { FiHome, FiList, FiHeart, FiArchive, FiGlobe, FiHeadphones, FiBriefcase, FiMoon, FiSun } from "react-icons/fi"
import { useAuth } from "../Contexts/AuthContext"
import { useTheme } from "../Contexts/ThemeContext"



const mainLinks = [
    { to: "/", labelKey: "home", icon: <FiHome /> },
    { to: "/shop", labelKey: "categories", icon: <FiList /> },
    { to: "/favourites", labelKey: "favourites", icon: <FiHeart /> },
    { to: "/orders", labelKey: "my_orders", icon: <FiArchive /> },
]

const moreLinks = [
    { to: "/contact", labelKey: "contact_us", icon: <FiHeadphones /> },
    { to: "/terms", labelKey: "about_us", icon: <FiBriefcase /> },
]

const textLinks = [
    { to: "/terms", labelKey: "user_agreement" },
    { to: "/contact", labelKey: "partnership" },
    { to: "/terms", labelKey: "privacy_policy" },
]


const MobileMenu = ({ show, onClose }) => {
    const { t, i18n } = useTranslation()
    const { user, isLoggedIn, logout } = useAuth()
    const { isDark, toggleTheme } = useTheme()

    const isArabic = i18n.resolvedLanguage === "ar"

    const handleLogout = () => {
        logout()
        onClose()
    }

    const handleLanguageClick = () => {
        i18n.changeLanguage(isArabic ? "en" : "ar")
    }

    return (
        <Offcanvas show={show} onHide={onClose} placement={isArabic ? "end" : "start"} style={{ width: "280px" }}>

            
            <Offcanvas.Header closeButton style={{ backgroundColor: "var(--soft-color)" }}>
                <div>
                    <FaUserCircle size={40} color="#BDC3CB" />
                    <div className="mt-2">
                        {
                            isLoggedIn
                                ? <>
                                    {t("hi_user", { name: user.name })}
                                    {" | "}
                                    <span role="button" onClick={handleLogout}>{t("log_out")}</span>
                                </>
                                : <>
                                    <Link to="/login" onClick={onClose} className="text-body text-decoration-none">{t("sign_in")}</Link>
                                    {" | "}
                                    <Link to="/fill-info" onClick={onClose} className="text-body text-decoration-none">{t("register")}</Link>
                                </>
                        }
                    </div>
                </div>
            </Offcanvas.Header>

            <Offcanvas.Body className="p-0">
                <div className="px-3 py-2">
                    {
                        mainLinks.map((link) => (
                            <Link key={link.labelKey} to={link.to} onClick={onClose} className="d-flex align-items-center gap-3 py-2 text-body text-decoration-none">
                                <span className="text-secondary">{link.icon}</span>
                                {t(link.labelKey)}
                            </Link>
                        ))
                    }
                </div>

                <hr className="my-1 mx-3" />

                <div className="px-3 py-2">
                    
                    <button
                        type="button"
                        className="d-flex align-items-center gap-3 py-2 text-body bg-transparent border-0 p-0 w-100"
                        onClick={handleLanguageClick}
                    >
                        <span className="text-secondary"><FiGlobe /></span>
                        {isArabic ? "English" : "العربية"}
                    </button>

                    
                    <button
                        type="button"
                        className="d-flex align-items-center gap-3 py-2 text-body bg-transparent border-0 p-0 w-100"
                        onClick={toggleTheme}
                    >
                        <span className="text-secondary">{isDark ? <FiSun /> : <FiMoon />}</span>
                        {isDark ? t("theme_light_mode") : t("theme_dark_mode")}
                    </button>

                    {
                        moreLinks.map((link) => (
                            <Link key={link.labelKey} to={link.to} onClick={onClose} className="d-flex align-items-center gap-3 py-2 text-body text-decoration-none">
                                <span className="text-secondary">{link.icon}</span>
                                {t(link.labelKey)}
                            </Link>
                        ))
                    }
                </div>

                <hr className="my-1 mx-3" />

                <div className="px-3 py-2">
                    {
                        textLinks.map((link) => (
                            <Link key={link.labelKey} to={link.to} onClick={onClose} className="d-block py-2 ps-5 text-body text-decoration-none">
                                {t(link.labelKey)}
                            </Link>
                        ))
                    }
                </div>
            </Offcanvas.Body>
        </Offcanvas>
    )
}

export default MobileMenu
