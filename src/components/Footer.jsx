import { Container, Row, Col } from "react-bootstrap"
import { Link } from "react-router"
import { useTranslation } from "react-i18next"
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaYoutube
} from "react-icons/fa"
import { FiChevronDown } from "react-icons/fi"

import B2 from "../assets/B2.png"
import apple from "../assets/apple.png"
import google from "../assets/android.png"
import us from "../assets/icon.png"


const footerLinks = [
    {
        titleKey: "footer_about",
        links: [
            { nameKey: "about_us", url: "/about" },
            { nameKey: "find_store", url: "/find-store" },
            { nameKey: "categories", url: "/shop" },
            { nameKey: "blogs", url: "/blogs" }
        ]
    },
    {
        titleKey: "partnership",
        links: [
            { nameKey: "about_us", url: "/about" },
            { nameKey: "find_store", url: "/find-store" },
            { nameKey: "categories", url: "/shop" },
            { nameKey: "blogs", url: "/blogs" }
        ]
    },
    {
        titleKey: "footer_information",
        links: [
            { nameKey: "help_center", url: "/terms" },
            { nameKey: "money_refund", url: "/refund" },
            { nameKey: "shipping", url: "/shipping" },
            { nameKey: "contact_us", url: "/contact" }
        ]
    },
    {
        titleKey: "footer_for_users",
        links: [
            { nameKey: "log_in", url: "/login" },
            { nameKey: "register", url: "/fill-info" },
            { nameKey: "settings", url: "/profile" },
            { nameKey: "my_orders", url: "/orders" }
        ]
    }
]

const socialLinks = [
    { icon: <FaFacebookF />, url: "#" },
    { icon: <FaTwitter />, url: "#" },
    { icon: <FaLinkedinIn />, url: "#" },
    { icon: <FaInstagram />, url: "#" },
    { icon: <FaYoutube />, url: "#" }
]

const Footer = () => {
    const { t, i18n } = useTranslation()
    const isArabic = i18n.resolvedLanguage === "ar"

    return (
        <footer className="mt-5 bg-body">

            <Container className="py-5">
                <Row className="g-4">

                    <Col xs={12} md={4} lg={2} style={{ marginTop: '-20px' }}>
                        <Link to="/">
                            <img src={B2} alt="Borcelle" className="img-fluid logo-img" />
                        </Link>

                        <p className="text-muted mt-3 mb-3">
                            {t("footer_description")}
                        </p>

                        <div className="d-flex gap-3">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    className="greyIcon d-flex align-items-center justify-content-center"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </Col>

                    
                    {footerLinks.map((section) => (
                        <Col key={section.titleKey} xs={6} md={4} lg={2}>
                            <h6 className="fw-semibold mb-3">
                                {t(section.titleKey)}
                            </h6>

                            <ul className="list-unstyled mb-0">
                                {section.links.map((link) => (
                                    <li key={link.url} className="mb-2">
                                        <Link to={link.url} className="text-muted text-decoration-none">
                                            {t(link.nameKey)}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </Col>
                    ))}

                    <Col xs={6} md={4} lg={2}>
                        <h6 className="fw-semibold mb-3">
                            {t("get_app")}
                        </h6>

                        <div className="d-flex flex-column gap-2">
                            <Link>
                                <img
                                    src={apple}
                                    alt="Download on App Store"
                                    className="img-fluid"
                                    style={{ maxWidth: "130px" }}
                                />
                            </Link>

                            <Link>
                                <img
                                    src={google}
                                    alt="Get it on Google Play"
                                    className="img-fluid"
                                    style={{ maxWidth: "130px" }}
                                />
                            </Link>
                        </div>
                    </Col>

                </Row>
            </Container>

            <div className="border-top py-3" style={{ backgroundColor: "var(--soft-color)" }}>
                <Container>
                    <Row className="align-items-center">

                        <Col xs={12} md={6} className="text-center text-md-start">
                            <span className="text-muted small">
                                {t("footer_copyright")}
                            </span>
                        </Col>

                        <Col xs={12} md={6} className="text-center text-md-end mt-2 mt-md-0">
                            <span className="text-muted small d-inline-flex align-items-center gap-2">
                                {
                                    isArabic
                                        ? <></>
                                        : <img src={us} alt="English" style={{ width: "24px" }} />
                                }

                                {isArabic ? "العربية" : "English"}

                                <FiChevronDown size={14} />
                            </span>
                        </Col>

                    </Row>
                </Container>
            </div>

        </footer>
    )
}

export default Footer
