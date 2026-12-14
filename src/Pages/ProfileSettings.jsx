import ProfileLayout from "../Layouts/ProfileLayout"
import { Col, Row, Container } from "react-bootstrap"
import { NavLink, Navigate } from "react-router";
import { FiChevronRight, FiEdit2 } from "react-icons/fi";
import { useAuth } from "../Contexts/AuthContext"
import userr from "../assets/user.jpeg"

const ProfileSettings = () => {
    const { user, isLoggedIn } = useAuth()

    
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />
    }

    const settingsLinks = [
        { title: "Add product", path: "/profile/add-product" },
        { title: "My products", path: "/profile/my-products" },
        { title: "My addresses", path: "/profile/addresses" },
        { title: "My Favourites", path: "/favourites" },
        { title: "About us page", path: "/about" },
        { title: "Contact us page", path: "/contact" },
        { title: "FAQ page", path: "/faq" },
        { title: "Terms and condition", path: "/terms" },
        { title: "Privacy Policy page", path: "/privacy" },
    ];
    const settingBoxStyle = {
        backgroundColor: "var(--bs-tertiary-bg)",
        borderRadius: "8px",
        padding: "16px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        textDecoration: "none",
        color: "var(--bs-body-color)",
        fontWeight: "500",
        fontSize: "15px",
        border: "none",

    };
    return (
        <ProfileLayout>

            <Container className=" mt-3" style={{ backgroundColor: "var(--bs-body-bg)", borderRadius: '5px' }}>
                <div
                    style={{
                        height: "65px",
                        background: "linear-gradient(90deg, #f52f5b, #d99aa9)",
                        borderRadius: "5px",
                        marginLeft: "-12px",
                        marginRight: "-12px",
                    }}
                >
                </div>
                <div className="px-3 px-md-4">
                    
                    <div className="d-flex align-items-center flex-wrap gap-3 pt-4">
                        <img
                            src={user.photo ? user.photo : userr}
                            alt="profile"
                            className="rounded-circle"
                            style={{ width: "80px", height: "80px", objectFit: "cover" }}
                        />
                        <div>
                            <h5 className="mb-1">{user.name}</h5>
                            <p className="text-muted mb-0">{user.email}</p>
                            <p className="text-muted mb-0">{user.phone}</p>
                        </div>

                        <NavLink
                            to="/profile/edit"
                            className="btn d-flex align-items-center gap-2 ms-md-auto"
                            style={{ border: "1px solid var(--pink-color)", color: "var(--pink-color)" }}
                        >
                            <FiEdit2 />
                            Edit profile
                        </NavLink>
                    </div>

                    <div className="pt-5">
                        <h6 className="mb-3">Settings</h6>

                        <Row className="g-2 g-md-4 pb-4">
                            {settingsLinks.map((item, index) => (
                                <Col xs={12} md={6} lg={4} key={index}>
                                    <NavLink to={item.path} style={settingBoxStyle}>
                                        <span>{item.title}</span>
                                        <FiChevronRight style={{ color: "var(--pink-color)", fontSize: "20px" }} />
                                    </NavLink>
                                </Col>
                            ))}
                        </Row>
                    </div>

                    <div className="text-center pb-5">
                        <NavLink to="/" className="btn  text-white px-5" style={{ backgroundColor: "var(--pink-color)" }}>
                            Start shopping
                        </NavLink>
                    </div>
                </div>
            </Container>
        </ProfileLayout>
    )
}

export default ProfileSettings
