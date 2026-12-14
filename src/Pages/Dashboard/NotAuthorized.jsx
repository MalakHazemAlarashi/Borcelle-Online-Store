import { Link } from "react-router"

const NotAuthorized = ({ loginPath = "/dashboard/login", message = "Please log in as an admin to see this page.", buttonText = "Return to login" }) => {
    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center p-3">
            <div className="text-center">
                <h1 className="fw-bold" style={{ color: "var(--pink-color)" }}>403</h1>
                <h4 className="mb-2">You are not authorized</h4>
                <p className="text-muted mb-4">{message}</p>

                <Link
                    to={loginPath}
                    className="btn text-white"
                    style={{ backgroundColor: "var(--pink-color)", border: "var(--pink-color)" }}
                >
                    {buttonText}
                </Link>
            </div>
        </div>
    )
}

export default NotAuthorized