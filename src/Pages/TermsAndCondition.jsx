import ProfileLayout from "../Layouts/ProfileLayout"
import { Container } from "react-bootstrap"
import { FaCaretLeft } from "react-icons/fa"
import { useNavigate } from "react-router"


export const termsSections = [
    { heading: "Acceptance of Terms", text: "By using this application, you acknowledge that you have read, understood, and agree to fully comply with these terms. If you do not agree with these terms, please do not use the application. The application management reserves the right to modify these terms at any time, and you will be notified of updates when necessary." },
    { heading: "Account Creation and Use", text: "By using this application, you acknowledge that you have read, understood, and agree to fully comply with these terms. If you do not agree with these terms, please do not use the application. The application management reserves the right to modify these terms at any time, and you will be notified of updates when necessary." },
    { heading: "Acceptance of Terms", text: "By using this application, you acknowledge that you have read, understood, and agree to fully comply with these terms. If you do not agree with these terms, please do not use the application. The application management reserves the right to modify these terms at any time, and you will be notified of updates when necessary." },
    { heading: "Intellectual Property Rights", text: "By using this application, you acknowledge that you have read, understood, and agree to fully comply with these terms. If you do not agree with these terms, please do not use the application. The application management reserves the right to modify these terms at any time, and you will be notified of updates when necessary." },
    { heading: "Account Creation and Use", text: "By using this application, you acknowledge that you have read, understood, and agree to fully comply with these terms. If you do not agree with these terms, please do not use the application. The application management reserves the right to modify these terms at any time, and you will be notified of updates when necessary." },
]


const TermsAndCondition = () => {
    const navigateTo = useNavigate()
    return (
        <ProfileLayout>
            <Container className=" mt-5 " style={{ backgroundColor: "var(--bs-body-bg)", borderRadius: '5px' }}>
                <div
                    className="d-flex align-items-center gap-3 rounded-top p-4  text-white"
                    style={{ background: "linear-gradient(to right, #E5395E, #E9A0B2)", }}
                >
                    <FaCaretLeft
                        size={26}
                        role="button"
                        onClick={() => navigateTo('/profile')}
                    />
                    <span className="fs-5">Terms and condition</span>
                </div>
                <div className="terms-scroll-box pt-4 pb-3">
                    {termsSections.map((section, index) => (
                        <div key={index} className="pb-3 mb-3 border-bottom">
                            <h5 style={{ color: "var(--pink-color)" }}>{section.heading}</h5>
                            <p className="text-muted mb-0">{section.text}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </ProfileLayout>
    )
}

export default TermsAndCondition