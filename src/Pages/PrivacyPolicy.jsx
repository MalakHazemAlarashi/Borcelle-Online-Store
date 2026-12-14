import { useState, useEffect } from "react"
import { useNavigate } from "react-router"
import { Container } from "react-bootstrap"
import { FaCaretLeft } from "react-icons/fa"
import ProfileLayout from "../Layouts/ProfileLayout"
import { SettingService } from "../Services/Shopservice"

const PrivacyPolicy = () => {
    const navigateTo = useNavigate()

    const [text, setText] = useState("")
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    useEffect(() => {
        const loadPolicy = async () => {
            try {
                const data = await SettingService.GetSettingService("privacy_policy")
                
                setText(data.data.value)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadPolicy()
    }, [])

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
                    <span className="fs-5">Privacy Policy page</span>
                </div>

                <div className="bg-body rounded p-4 p-md-5">
                    {
                        loading
                            ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                            : errorMsg
                                ? <p className="text-danger text-center py-5">{errorMsg}</p>
                                : text
                                    ? <p style={{ whiteSpace: "pre-line" }}>{text}</p>
                                    : <p className="text-muted text-center py-5">Nothing to show yet.</p>
                    }
                </div>
            </Container>
        </ProfileLayout>
    )
}

export default PrivacyPolicy
