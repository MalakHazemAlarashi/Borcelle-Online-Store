import { useState } from "react"
import { useNavigate } from "react-router"
import { Container } from "react-bootstrap"
import { MdOutlinePerson, MdOutlineEmail, MdOutlineChat } from "react-icons/md"
import { FaCaretLeft } from "react-icons/fa"
import { ContactService } from "../Services/Shopservice"
import ProfileLayout from "../Layouts/ProfileLayout"

const ContactUs = () => {

    const navigateTo = useNavigate()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState(null)
    const [successMsg, setSuccessMsg] = useState(null)

    const handleFormSubmit = async (e) => {
        e.preventDefault()
        setErrorMsg(null)
        setSuccessMsg(null)
        setLoading(true)

        try {
            await ContactService.SendMessageService(email, message)
            setSuccessMsg("Your message has been sent successfully")
            setName('')
            setEmail('')
            setMessage('')
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <ProfileLayout>
            <Container className="py-4">

                <div
                    className="d-flex align-items-center gap-3 rounded-top p-4 text-white"
                    style={{ background: "linear-gradient(to right, #E5395E, #E9A0B2)" }}
                >
                    <FaCaretLeft
                        size={26}
                        role="button"
                        onClick={() => navigateTo('/profile')}
                    />
                    <span className="fs-5">Contact us page</span>
                </div>
                <div className="bg-body  rounded p-5">

                    <form onSubmit={handleFormSubmit}>

                        <div className="mb-3 position-relative d-flex align-items-center">
                            <input
                                type="text"
                                className="form-control py-3"
                                placeholder="Name..."
                                value={name}
                                onInput={(e) => setName(e.target.value)}
                            />
                            <MdOutlinePerson size={22} className="position-absolute" style={{ right: "20px", color: "var(--pink-color)" }} />
                        </div>

                        <div className="mb-3 position-relative d-flex align-items-center">
                            <input
                                type="email"
                                className="form-control py-3"
                                placeholder="Email"
                                value={email}
                                onInput={(e) => setEmail(e.target.value)}
                            />
                            <MdOutlineEmail size={22} className="position-absolute" style={{ right: "20px", color: "var(--pink-color)" }} />
                        </div>
                        <div className="mb-3 position-relative">
                            <textarea
                                className="form-control py-3"
                                rows="7"
                                placeholder="Write  message"
                                value={message}
                                onInput={(e) => setMessage(e.target.value)}
                            ></textarea>
                            <MdOutlineChat size={22} className="position-absolute" style={{ right: "20px", top: "18px", color: "var(--pink-color)" }} />
                        </div>

                        {
                            errorMsg
                                ? <div className="alert alert-warning">{errorMsg}</div>
                                : <></>
                        }

                        {
                            successMsg
                                ? <div className="alert alert-success">{successMsg}</div>
                                : <></>
                        }

                        <button
                            type="submit"
                            className="btn text-white w-100 py-3"
                            style={{ backgroundColor: 'var(--pink-color)', border: '0' }}
                            disabled={loading || name.length === 0 || email.length === 0 || message.length === 0}
                        >
                            {
                                loading
                                    ? <>Sending...</>
                                    : <>Send</>
                            }
                        </button>




                    </form>
                </div>

            </Container>
        </ProfileLayout>

    )
}

export default ContactUs