import { useState } from "react"
import { Container, Row, Col, Nav, Modal, Button } from "react-bootstrap"
import { FaUserCircle } from "react-icons/fa"
import { useTranslation } from "react-i18next"
import green from '../assets/green.png'
import { useNavigate } from "react-router"
import { useAuth } from "../Contexts/AuthContext"


const categories = [
    "cat_automobiles",
    "cat_clothes",
    "cat_home_interiors",
    "cat_computer_tech",
    "cat_tools",
    "cat_sports",
    "cat_pets",
    "cat_machinery",
    "cat_more",
]

const promoCards = [
    { bgColor: "#F3A55D", textKey: "promo_supplier_offer" },
    { bgColor: "#F0729A", textKey: "promo_send_quotes" },
]

const Hero = () => {
    const { t } = useTranslation()

    const [activeCategory, setActiveCategory] = useState(categories[0])
    const [showLogout, setShowLogout] = useState(false)
    const navigateTo = useNavigate()
    const { user, isLoggedIn, logout } = useAuth()

    const handleConfirmLogout = () => {
        setShowLogout(false)
        logout()
    }

    return (
        <Container className="py-3 py-lg-4">

            <div className="hero-box">
                <Row className="g-3">

                    <Col lg={2} className="d-none d-lg-block">
                        <Nav
                            className="flex-column"
                            activeKey={activeCategory}
                            onSelect={(selectedKey) => setActiveCategory(selectedKey)}
                        >
                            {
                                categories.map((category) => (
                                    <Nav.Link
                                        key={category}
                                        eventKey={category}
                                        className="text-body text-nowrap rounded"
                                        style={{ backgroundColor: activeCategory === category ? "var(--soft-blue-active)" : "transparent" }}
                                    >
                                        {t(category)}
                                    </Nav.Link>
                                ))
                            }
                        </Nav>
                    </Col>

                    <Col xs={12} lg={7}>
                        <div
                            className="d-flex align-items-center justify-content-between h-100 rounded p-4 text-dark"
                            style={{
                                minHeight: "180px",
                                backgroundImage: `url(${green})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                backgroundRepeat: "no-repeat",
                            }}
                        >
                            <div>
                                <p className="mb-0">{t("hero_latest")}</p>
                                <h2 className="fw-bold">{t("hero_title")}</h2>
                                <button className="btn btn-light mt-2">{t("learn_more")}</button>
                            </div>
                        </div>
                    </Col>

                    <Col lg={3} className="d-none d-lg-flex flex-column gap-3">
                        <div className="rounded p-3" style={{ backgroundColor: "var(--soft-blue)" }}>
                            {
                                isLoggedIn
                                    ? <>
                                        <div className="d-flex align-items-center gap-2 mb-2">
                                            {
                                                user.photo
                                                    ? <img src={user.photo} alt="profile" className="rounded-circle" style={{ width: "30px", height: "30px", objectFit: "cover" }} />
                                                    : <FaUserCircle size={30} />
                                            }
                                            <span>{t("hi_user", { name: user.name })}<br />{t("lets_get_started")}</span>
                                        </div>
                                        <button
                                            className="btn btn-outline-danger bg-body w-100"
                                            onClick={() => setShowLogout(true)}
                                        >
                                            {t("log_out")}
                                        </button>
                                    </>
                                    : <>
                                        <div className="d-flex align-items-center gap-2 mb-2">
                                            <FaUserCircle size={30} />
                                            <span>{t("hi_guest")}<br />{t("lets_get_started")}</span>
                                        </div>
                                        <button className="btn w-100 text-white mb-2" style={{ backgroundColor: "var(--pink-color)" }}
                                            onClick={() => navigateTo('/fill-info')}>
                                            {t("join_now")}
                                        </button>
                                        <button className="btn btn-outline-danger bg-body w-100" onClick={() => navigateTo('/login')}>{t("log_in")}</button>
                                    </>
                            }
                        </div>
                        <Nav className="flex-column gap-3">
                            {
                                promoCards.map((card) => (
                                    <Nav.Link key={card.textKey} className="p-0">
                                        <div
                                            className="rounded p-3 text-white"
                                            style={{ backgroundColor: card.bgColor }}
                                        >
                                            {t(card.textKey)}
                                        </div>
                                    </Nav.Link>
                                ))
                            }
                        </Nav>
                    </Col>
                </Row>
            </div>

            <Modal show={showLogout} onHide={() => setShowLogout(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title >{t("log_out")}</Modal.Title>
                </Modal.Header>
                <Modal.Body>Are you sure you want to log out ?</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowLogout(false)}>
                        {t("cancel")}
                    </Button>
                    <Button variant="danger" onClick={handleConfirmLogout}>
                        {t("log_out")}
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    )
}

export default Hero