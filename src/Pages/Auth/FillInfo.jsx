import { MdOutlineCamera, MdOutlinePerson, MdOutlineEmail, MdOutlinePhone } from "react-icons/md"
import { useRef, useState } from "react"
import AuthLayout from "../../Layouts/AuthLayout"
import { Container } from "react-bootstrap"
import { useNavigate } from "react-router"
import { AuthService } from "../../Services/AuthService"

const FillInfo = () => {
    const navigateTo = useNavigate()

    const fileInput = useRef()
    const [photoPreview, setPhotoPreview] = useState(null)
    const [photoFile, setPhotoFile] = useState(null)
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [errorMsg, setErrorMsg] = useState(null)
    const [loading, setLoading] = useState(false)

    const handlePhotoBoxClick = () => {
        fileInput.current.click()
    }

    const handlePhotoChange = (e) => {
        const selectedFile = e.target.files[0]

        if (selectedFile) {
            const previewUrl = URL.createObjectURL(selectedFile)
            setPhotoPreview(previewUrl)
            setPhotoFile(selectedFile)
        }
    }

    const handleSaveClick = async () => {
        setErrorMsg(null)

        if (!name.trim()) {
            setErrorMsg("Please enter your name")
            return
        }
        if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
            setErrorMsg("Please enter a valid email")
            return
        }
        if (phone.trim().length < 8) {
            setErrorMsg("Please enter at least 8 digits for the phone number")
            return
        }

        setLoading(true)

        try {
            await AuthService.RegisterService(name.trim(), email.trim(), phone.trim(), photoFile)

            
            localStorage.setItem("pending_registration", JSON.stringify({
                name: name.trim(),
                email: email.trim(),
                phone: phone.trim()
            }))

            
            navigateTo('/login', { state: { registered: true } })
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout>
            <div className="w-75 mx-auto pb-3">
                <h3 className="text-start">Fill your information</h3>
                <p className="text-muted text-start">Enter your details</p>
            </div>

            <input
                type="file"
                accept="image/*"
                ref={fileInput}
                onChange={handlePhotoChange}
                style={{ display: "none" }}
            />

            <div
                onClick={handlePhotoBoxClick}
                className="border rounded d-flex flex-column align-items-center justify-content-center mx-auto mb-4"
                style={{ width: "110px", height: "110px", cursor: "pointer" }}
            >
                {
                    photoPreview
                        ? <img src={photoPreview} alt="preview" className="w-100 h-100 rounded" style={{ objectFit: "cover" }} />
                        : <>
                            <MdOutlineCamera size={35} style={{ color: "var(--pink-color)" }} />
                            <span className="text-muted small mt-1">Add photo</span>
                        </>
                }
            </div>

            <Container className="w-75">
                <div className="mb-3 position-relative d-flex align-items-center">
                    <input type="text" className="form-control" placeholder="Name..." value={name}
                        onChange={(e) => { setName(e.target.value) }} />
                    <MdOutlinePerson size={20} className="position-absolute" style={{ right: "15px", color: "var(--pink-color)" }} />
                </div>

                <div className="mb-3 position-relative d-flex align-items-center">
                    <input type="email" className="form-control" placeholder="Email" value={email}
                        onChange={(e) => { setEmail(e.target.value) }} />
                    <MdOutlineEmail size={20} className="position-absolute" style={{ right: "15px", color: "var(--pink-color)" }} />
                </div>



                <div className="mb-4 position-relative d-flex align-items-center">
                    <input type="text" className="form-control" placeholder="Add number" value={phone}
                        onChange={(e) => { setPhone(e.target.value) }} />
                    <MdOutlinePhone size={20} className="position-absolute" style={{ right: "15px", backgroundColor: "white", color: "var(--pink-color)" }} />
                </div>

                {
                    errorMsg
                        ? <div className="alert alert-warning">{errorMsg}</div>
                        : <></>
                }

                <button className="btn w-100 text-white mt-4"
                    style={{ backgroundColor: "var(--pink-color)", borderColor: "var(--pink-color)" }}
                    disabled={loading}
                    onClick={handleSaveClick}
                >
                    {
                        loading
                            ? <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</>
                            : <>Save</>
                    }
                </button>
            </Container>
        </AuthLayout>
    )
}

export default FillInfo
