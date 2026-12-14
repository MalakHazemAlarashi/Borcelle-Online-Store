import { useState } from "react"
import { Offcanvas, Modal } from "react-bootstrap"
import { Link, useLocation, useNavigate } from "react-router"
import { useTranslation } from "react-i18next"
import B2 from "../assets/B2.png"
import LanguageSwitcher from "../components/LanguageSwitcher"
import ThemeSwitcher from "../components/ThemeSwitcher"
import { useAdminAuth } from "../Contexts/Adminauthcontext"
import { AdminService } from "../Services/Adminservice"
import { FiGrid, FiBox, FiList, FiShoppingBag, FiMapPin, FiMap, FiMenu, FiLogOut, FiFileText, FiShield } from "react-icons/fi"



const menuLinks = [
    { to: "/dashboard", labelKey: "dash_overview", icon: <FiGrid /> },
    { to: "/dashboard/products", labelKey: "dash_products", icon: <FiBox /> },
    { to: "/dashboard/categories", labelKey: "categories", icon: <FiList /> },
    { to: "/dashboard/orders", labelKey: "orders", icon: <FiShoppingBag /> },
    { to: "/dashboard/terms", label: "Terms and Conditions", icon: <FiFileText /> },
    { to: "/dashboard/privacy", label: "Privacy Policy", icon: <FiShield /> },
    { to: "/dashboard/cities", labelKey: "cities", icon: <FiMapPin /> },
    { to: "/dashboard/brands", labelKey: "brands", icon: <FiMapPin /> },
    { to: "/dashboard/municipals", labelKey: "municipals", icon: <FiMap /> },
]


const DashboardLayout = ({ title, children }) => {
    const { t, i18n } = useTranslation()
    const location = useLocation()
    const navigateTo = useNavigate()
    const { admin, adminLogout } = useAdminAuth()

    
    const [showMenu, setShowMenu] = useState(false)

    
    const [showLogoutModal, setShowLogoutModal] = useState(false)

    const isArabic = i18n.resolvedLanguage === "ar"

    const handleLogout = async () => {
        setShowLogoutModal(false)

        try {
            await AdminService.LogoutService()
        } catch (err) {
            console.log(err)
        }

        
        adminLogout()
        navigateTo("/dashboard/login")
    }

    
    const menu = (
        <div className="d-flex flex-column h-100">
            <Link to="/dashboard" className="mb-4 d-block">
                <img src={B2} alt="Borcelle" className="logo-img" style={{ height: "36px" }} />
            </Link>

            <div className="d-flex flex-column gap-1">
                {
                    menuLinks.map((link) => {
                        
                        const isActive = location.pathname === link.to

                        return (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={() => setShowMenu(false)}
                                className={"d-flex align-items-center gap-3 px-3 py-2 rounded text-decoration-none " + (isActive ? "text-white" : "text-body")}
                                style={{ backgroundColor: isActive ? "var(--pink-color)" : "transparent" }}
                            >
                                {link.icon}
                                {link.label ? link.label : t(link.labelKey)}
                            </Link>
                        )
                    })
                }
            </div>

            
            <button
                type="button"
                className="mt-auto d-flex align-items-center gap-3 px-3 py-2 border-0 bg-transparent"
                style={{ color: "var(--pink-color)" }}
                onClick={() => setShowLogoutModal(true)}
            >
                <FiLogOut />
                {t("log_out")}
            </button>
        </div>
    )

    return (
        <div className="d-flex">

            
            <div
                className="d-none d-md-block bg-body p-3 position-sticky top-0 vh-100 overflow-auto"
                style={{ width: "250px", flexShrink: 0, borderInlineEnd: "1px solid var(--bs-border-color)" }}
            >
                {menu}
            </div>

            
            
            <div className="flex-grow-1" style={{ minWidth: 0 }}>
                <div className="sticky-top bg-body shadow-sm px-3 py-2 d-flex align-items-center gap-3">
                    <button type="button" className="d-md-none border-0 bg-transparent p-0" onClick={() => setShowMenu(true)}>
                        <FiMenu size={24} />
                    </button>

                    <h5 className="mb-0 fw-semibold">{title}</h5>

                    
                    <div className="d-flex align-items-center gap-3 text-muted" style={{ marginInlineStart: "auto" }}>
                        <span className="d-none d-md-inline small">{t("hi_user", { name: admin.name })}</span>
                        <LanguageSwitcher className="text-muted" />
                        <ThemeSwitcher className="text-muted" />
                        <button type="button" className="border-0 bg-transparent p-0 text-center text-muted" onClick={() => setShowLogoutModal(true)}>
                            <FiLogOut size={20} />
                            <div style={{ fontSize: "12px" }}>{t("log_out")}</div>
                        </button>
                    </div>
                </div>

                <div className="p-3 p-md-4">
                    {children}
                </div>
            </div>

            
            <Offcanvas show={showMenu} onHide={() => setShowMenu(false)} placement={isArabic ? "end" : "start"} style={{ width: "260px" }}>
                <Offcanvas.Header closeButton />
                <Offcanvas.Body className="pt-0">
                    {menu}
                </Offcanvas.Body>
            </Offcanvas>

            
            <Modal show={showLogoutModal} onHide={() => setShowLogoutModal(false)} centered>
                <Modal.Body className="text-center p-4">
                    <h5 className="mb-2">Log out</h5>
                    <p className="text-muted mb-4">Are you sure you want to log out?</p>

                    <div className="d-flex gap-2 justify-content-center">
                        <button type="button" className="btn btn-outline-secondary" onClick={() => setShowLogoutModal(false)}>
                            Cancel
                        </button>
                        <button
                            type="button"
                            className="btn text-white"
                            style={{ backgroundColor: "var(--pink-color)", border: "var(--pink-color)" }}
                            onClick={handleLogout}
                        >
                            Yes, log out
                        </button>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    )
}

export default DashboardLayout
