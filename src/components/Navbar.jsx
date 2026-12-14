import { useState } from "react"
import { Container, Row, Col } from "react-bootstrap"
import { NavLink } from "react-router"
import { useTranslation } from "react-i18next"
import B2 from '../assets/B2.png';
import { useAuth } from "../Contexts/AuthContext"
import { useCart } from "../Contexts/CartContext"
import CartMenu from "./CartMenu"
import MobileMenu from "./Mobilemenu"
import LanguageSwitcher from "./LanguageSwitcher"
import ThemeSwitcher from "./ThemeSwitcher"
import SearchBar from "./SearchBar"
import { FiUser, FiMessageSquare, FiPackage, FiShoppingCart, FiMenu, FiHeart } from "react-icons/fi"

const Navbar = () => {
    const { t } = useTranslation()

    
    const { cartCount, showCart, openCart, closeCart } = useCart()
    const { isLoggedIn } = useAuth()

    
    const [showMenu, setShowMenu] = useState(false)

    
    const cartBadge = cartCount > 0
        ? <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
            style={{ backgroundColor: "var(--pink-color)" }}
        >
            {cartCount > 99 ? "99+" : cartCount}
        </span>
        : <></>

    return (
        <div className="sticky-top shadow-sm bg-body">

            
            <Container className="d-md-none py-3">

                
                <div className="d-flex align-items-center gap-3">
                    <button type="button" className="border-0 bg-transparent p-0" onClick={() => setShowMenu(true)}>
                        <FiMenu size={24} />
                    </button>

                    <NavLink to="/"><img src={B2} alt="Borcelle" className="logo-img" style={{ height: "32px" }} /></NavLink>

                    
                    <NavLink to="/favourites" className="text-body ms-auto">
                        <FiHeart size={22} />
                    </NavLink>

                    <button type="button" onClick={openCart} className="border-0 bg-transparent p-0">
                        <div className="position-relative d-inline-block">
                            <FiShoppingCart size={22} />
                            {cartBadge}
                        </div>
                    </button>

                    <NavLink to={isLoggedIn ? "/profile" : "/login"} className="text-body">
                        <FiUser size={22} />
                    </NavLink>

                    <LanguageSwitcher className="text-body" />
                </div>

                
                <SearchBar isPhone={true} />
            </Container>

            
            <Container className="d-none d-md-block py-3">
                <Row className="align-items-center">
                    <Col md={2}>
                        <NavLink to="/"><img src={B2} alt="Borcelle" className="img-fluid logo-img" /></NavLink>
                    </Col>

                    <Col md={5}>
                        
                        <SearchBar isPhone={false} />
                    </Col>

                    <Col md={5}>
                        <div className="d-flex justify-content-end gap-2 gap-lg-4 text-muted" style={{ fontSize: "12px" }}>
                            <NavLink to="/profile" className="text-center text-muted text-decoration-none">
                                <FiUser size={20} />
                                <div>{t("profile")}</div>
                            </NavLink>
                            <NavLink to="/contact" className="text-center text-muted text-decoration-none">
                                <FiMessageSquare size={20} />
                                <div>{t("message")}</div>
                            </NavLink>
                            <NavLink to="/orders" className="text-center text-muted text-decoration-none">
                                <FiPackage size={20} />
                                <div>{t("orders")}</div>
                            </NavLink>
                            <NavLink to="/favourites" className="text-center text-muted text-decoration-none">
                                <FiHeart size={20} />
                                <div>{t("favourites")}</div>
                            </NavLink>
                            <button type="button" onClick={openCart} className="border-0 bg-transparent p-0 text-center text-muted">
                                <div className="position-relative d-inline-block">
                                    <FiShoppingCart size={20} />
                                    {cartBadge}
                                </div>
                                <div>{t("my_cart")}</div>
                            </button>
                            <LanguageSwitcher className="text-muted" />
                            <ThemeSwitcher className="text-muted" />
                        </div>
                    </Col>
                </Row>
            </Container>

            <MobileMenu show={showMenu} onClose={() => setShowMenu(false)} />
            <CartMenu show={showCart} onClose={closeCart} />
        </div>
    )
}

export default Navbar
