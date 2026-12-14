import { useState, useEffect } from "react"
import { useNavigate, Navigate } from "react-router"
import { Container, Row, Col } from "react-bootstrap"
import { FaCaretLeft } from "react-icons/fa"
import { FiTrash2 } from "react-icons/fi"
import ProfileLayout from "../Layouts/ProfileLayout"
import { useAuth } from "../Contexts/AuthContext"
import { AddressService } from "../Services/Shopservice"


const addressFields = [
    { key: "name", label: "Address name" },
    { key: "phone", label: "Phone" },
    { key: "city", label: "City" },
    { key: "neighborhood", label: "Neighborhood" },
    { key: "street", label: "Street" },
    { key: "building", label: "Building" },
    { key: "zip_code", label: "Zip code" },
]

const emptyAddress = { name: "", phone: "", city: "", neighborhood: "", street: "", building: "", zip_code: "" }

const Addresses = () => {
    const navigateTo = useNavigate()
    const { isLoggedIn } = useAuth()

    const [addresses, setAddresses] = useState([])
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    const [reloadCount, setReloadCount] = useState(0)

    const [showForm, setShowForm] = useState(false)
    const [form, setForm] = useState(emptyAddress)
    const [saving, setSaving] = useState(false)
    const [formError, setFormError] = useState(null)
    const [successMsg, setSuccessMsg] = useState(null)

    
    const [deletingId, setDeletingId] = useState(null)

    
    useEffect(() => {
        if (!isLoggedIn) {
            return
        }

        const loadAddresses = async () => {
            setLoading(true)

            try {
                const data = await AddressService.GetAddressesService()
                setAddresses(Array.isArray(data.data) ? data.data : [])
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadAddresses()
    }, [isLoggedIn, reloadCount])

    const handleSave = async (e) => {
        e.preventDefault()
        setFormError(null)
        setSuccessMsg(null)

        
        const somethingMissing = addressFields.some((field) => form[field.key].trim() === "")
        if (somethingMissing) {
            setFormError("Please fill in the whole address.")
            return
        }

        setSaving(true)

        try {
            await AddressService.AddAddressService(form)
            setSuccessMsg("Your address has been saved.")
            setForm(emptyAddress)
            setShowForm(false)
            setReloadCount(reloadCount + 1)
        } catch (err) {
            setFormError(err.message)
        } finally {
            setSaving(false)
        }
    }

    const handleDelete = async (address) => {
        if (!window.confirm("Delete the address \"" + address.name + "\"?")) {
            return
        }

        setDeletingId(address.id)
        setErrorMsg(null)
        setSuccessMsg(null)

        try {
            await AddressService.DeleteAddressService(address.id)
            setReloadCount(reloadCount + 1)
        } catch (err) {
            setErrorMsg(err.message)
        } finally {
            setDeletingId(null)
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
                    <span className="fs-5">My addresses</span>

                    <button
                        type="button"
                        className="btn btn-light ms-auto"
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? "Close" : "Add address"}
                    </button>
                </div>

                <div className="bg-body rounded p-4 p-md-5">
                    {
                        successMsg
                            ? <div className="alert alert-success">{successMsg}</div>
                            : <></>
                    }

                    {
                        showForm
                            ? <form onSubmit={handleSave} className="border rounded p-3 p-md-4 mb-4">
                                <h6 className="fw-bold mb-3">New address</h6>

                                <Row className="g-3">
                                    {
                                        addressFields.map((field) => (
                                            <Col xs={12} md={6} key={field.key}>
                                                <label className="form-label" htmlFor={"address-" + field.key}>{field.label}</label>
                                                <input
                                                    id={"address-" + field.key}
                                                    type="text"
                                                    className="form-control"
                                                    value={form[field.key]}
                                                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                                                />
                                            </Col>
                                        ))
                                    }
                                </Row>

                                {
                                    formError
                                        ? <div className="alert alert-warning mt-3 mb-0">{formError}</div>
                                        : <></>
                                }

                                <button
                                    type="submit"
                                    className="btn text-white px-5 mt-3"
                                    style={{ backgroundColor: "var(--pink-color)" }}
                                    disabled={saving}
                                >
                                    {saving ? "Saving..." : "Save address"}
                                </button>
                            </form>
                            : <></>
                    }

                    {
                        errorMsg
                            ? <div className="alert alert-warning">{errorMsg}</div>
                            : <></>
                    }

                    {
                        loading
                            ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                            : addresses.length === 0
                                ? <p className="text-muted text-center py-4">You have no saved addresses yet.</p>
                                : <Row className="g-3">
                                    {
                                        addresses.map((address) => (
                                            <Col xs={12} md={6} key={address.id}>
                                                <div className="border rounded p-3 h-100 d-flex justify-content-between align-items-start gap-3">
                                                    <div>
                                                        <div className="fw-bold">{address.name}</div>
                                                        <div className="text-muted small">{address.phone}</div>
                                                        <div className="small mt-2">
                                                            {address.city ? address.city + ", " : ""}{address.neighborhood}, {address.street}, {address.building}
                                                        </div>
                                                        <div className="text-muted small">Zip code: {address.zip_code}</div>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-danger btn-sm"
                                                        disabled={deletingId === address.id}
                                                        onClick={() => handleDelete(address)}
                                                    >
                                                        <FiTrash2 />
                                                    </button>
                                                </div>
                                            </Col>
                                        ))
                                    }
                                </Row>
                    }
                </div>
            </Container>
        </ProfileLayout>
    )
}

export default Addresses
