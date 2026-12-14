import { Container, Dropdown } from "react-bootstrap"
import { NavLink } from "react-router"
import { useTranslation } from "react-i18next"

const navLinkClass = ({ isActive }) =>
    "text-decoration-none " + (isActive ? "" : "text-body")

const navLinkStyle = ({ isActive }) =>
    isActive ? { color: "var(--pink-color)" } : {}


const TopBar = () => {
    
    const { t, i18n } = useTranslation()
    const isArabic = i18n.resolvedLanguage === "ar"

    return (
        <div className="border-top bg-body d-none d-md-block">
            <Container className="d-flex justify-content-between align-items-center py-2">
                <div className="d-flex align-items-center gap-4">

                    <NavLink to="/shop" className={navLinkClass} style={navLinkStyle}>{t("shop")}</NavLink>
                    <NavLink to="/" className={navLinkClass} style={navLinkStyle}>{t("homepage")}</NavLink>
                     

                    <Dropdown>
                        <Dropdown.Toggle as="span" role="button" className="text-body" style={{ cursor: "pointer" }}>
                            {t("help")}
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            <Dropdown.Item as={NavLink} to="/faq">{t("faq")}</Dropdown.Item>
                            <Dropdown.Item as={NavLink} to="/contact">{t("contact_us")}</Dropdown.Item>
                            <Dropdown.Item as={NavLink} to="/shipping">{t("shipping")}</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>

                </div>

                <Dropdown>
                    <Dropdown.Toggle as="span" role="button" className="text-body" style={{ cursor: "pointer" }}>
                        {isArabic ? "العربية" : "English"}
                    </Dropdown.Toggle>
                    <Dropdown.Menu align="end">
                        <Dropdown.Item onClick={() => i18n.changeLanguage("en")}>English</Dropdown.Item>
                        <Dropdown.Item onClick={() => i18n.changeLanguage("ar")}>العربية</Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>

            </Container>
        </div>
    )
}

export default TopBar
