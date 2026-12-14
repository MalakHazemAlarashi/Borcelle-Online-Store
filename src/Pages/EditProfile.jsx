import { useState } from "react"
import { useNavigate, Navigate } from "react-router"
import { Container } from "react-bootstrap"
import { FaCaretLeft } from "react-icons/fa"
import ProfileLayout from "../Layouts/ProfileLayout"
import { useAuth } from "../Contexts/AuthContext"
import { ProfileService } from "../Services/Shopservice"

const EditProfile = () => {
    const navigateTo = useNavigate()
    const { user, isLoggedIn, updateUser } = useAuth()

    
    const [name, setName] = useState(user?.name || "")
    const [email, setEmail] = useState(user?.email || "")
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState(null)
    const [successMsg, setSuccessMsg] = useState(null)


    
    const savedName = user?.name || ""
    const savedEmail = user?.email || ""
    const nameChanged = name.trim() !== savedName
    
    const emailChanged = email.trim() !== savedEmail && email.trim() !== ""
    const hasChanges = nameChanged || emailChanged


    const handleFormSubmit = async (e) => {
        e.preventDefault()
        setErrorMsg(null)
        setSuccessMsg(null)

        
        const changes = {}
        if (nameChanged) {
            changes.name = name.trim()
        }
        if (emailChanged) {
            changes.email = email.trim()
        }

        
        if (!hasChanges) {
            setErrorMsg("You did not change anything.")
            return
        }

        setLoading(true)

        try {
            await ProfileService.UpdateProfileService(changes)

            
            updateUser(changes)

            setSuccessMsg("Your profile has been updated")
            
            setTimeout(() => navigateTo('/profile'), 1200)
        } catch (err) {
            setErrorMsg(err.message)
            setLoading(false)
        }
    }

    
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />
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
                    <span className="fs-5">Edit profile</span>
                </div>

                <div className="bg-body rounded p-4 p-md-5">
                    <form onSubmit={handleFormSubmit}>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="editName">Name</label>
                            <input
                                id="editName"
                                type="text"
                                className="form-control py-3"
                                placeholder="Your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>




                        <div className="mb-3">
                            <label className="form-label" htmlFor="editEmail">Email</label>
                            <input
                                id="editEmail"
                                type="email"
                                className="form-control py-3"
                                placeholder="Your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label" htmlFor="editPhone">Phone</label>
                            <input
                                id="editPhone"
                                type="text"
                                className="form-control py-3"
                                value={user?.phone || ""}
                                disabled
                            />
                            <div className="form-text">The phone number is used to log in, so it cannot be changed here.</div>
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

                        <div className="d-flex flex-column flex-sm-row gap-2">
                            <button
                                type="submit"
                                className="btn text-white px-5 py-2"
                                style={{ backgroundColor: 'var(--pink-color)', border: '0' }}
                                disabled={loading || name.trim().length === 0}
                            >
                                {loading ? <>Saving...</> : <>Save changes</>}
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline-secondary px-5 py-2"
                                onClick={() => navigateTo('/profile')}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </Container>
        </ProfileLayout>
    )
}

export default EditProfile
