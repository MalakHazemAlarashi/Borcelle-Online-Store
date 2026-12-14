import { useState } from "react"
import { Container, Row, Col } from "react-bootstrap"
import pink from "../assets/pink.png"
import { ContactService } from "../Services/Shopservice"

const SupplierCTA = () => {

    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [showMobileForm, setShowMobileForm] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError("")
        setSuccess("")

        if (!email.trim() || !message.trim()) {
            setError("Please fill in all fields.")
            return
        }

        try {
            setLoading(true)

            await ContactService.SendMessageService(
                email.trim(),
                message.trim()
            )

            setSuccess("Your inquiry has been sent successfully!")

            setEmail("")
            setMessage("")

        } catch (err) {
            setError(
                err.message || "Could not send your inquiry. Please try again."
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <Container
            className="rounded p-4 p-md-5 my-4 text-white"
            style={{
                backgroundImage: `url(${pink})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
        >

            <Row className="align-items-center">

                <Col xs={12} md={6} className="mb-4 mb-md-0">

                    <h2
                        className="fw-bold"
                        style={{
                            fontSize: "clamp(1.1rem, 4vw, 2rem)"
                        }}
                    >
                        An easy way to send requests to all suppliers
                    </h2>

                    <p className="d-none d-md-block">
                        Send your request directly and let suppliers know
                        what you need.
                    </p>

                    <button
                        type="button"
                        className="btn bg-body d-md-none mt-2"
                        style={{
                            color: "var(--pink-color)"
                        }}
                        onClick={() => setShowMobileForm(!showMobileForm)}
                    >
                        {showMobileForm
                            ? "Hide inquiry form"
                            : "Send inquiry"
                        }
                    </button>

                </Col>


                <Col
                    xs={12}
                    md={6}
                    className={
                        showMobileForm
                            ? "mt-3 mt-md-0"
                            : "d-none d-md-block"
                    }
                >

                    <div className="bg-body text-body rounded p-4">

                        <h6 className="fw-bold mb-3">
                            Send inquiry to suppliers
                        </h6>

                        <form onSubmit={handleSubmit}>

                            <input
                                type="email"
                                className="form-control mb-3"
                                placeholder="Your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                                required
                            />


                            <textarea
                                className="form-control mb-3"
                                placeholder="Tell suppliers what you need..."
                                rows={5}
                                maxLength={65000}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                disabled={loading}
                                required
                            />


                            {error && (
                                <p className="text-danger small mb-2">
                                    {error}
                                </p>
                            )}


                            {success && (
                                <p className="text-success small mb-2">
                                    {success}
                                </p>
                            )}


                            <button
                                type="submit"
                                className="btn text-white w-100"
                                style={{
                                    backgroundColor: "var(--pink-color)"
                                }}
                                disabled={loading}
                            >
                                {loading
                                    ? "Sending..."
                                    : "Send inquiry"
                                }
                            </button>

                        </form>

                    </div>

                </Col>

            </Row>

        </Container>
    )
}

export default SupplierCTA