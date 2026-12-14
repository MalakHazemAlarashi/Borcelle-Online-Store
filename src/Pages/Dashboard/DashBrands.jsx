import { useState, useEffect } from "react"
import { Modal, Button } from "react-bootstrap"
import DashboardLayout from "../../Layouts/DashboardLayout"
import { AdminService } from "../../Services/Adminservice"
import { FiEdit2, FiTrash2 } from "react-icons/fi"

const DashBrands = () => {
    const [brands, setBrands] = useState([])
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)
    const [reloadCount, setReloadCount] = useState(0)
    const [successMsg, setSuccessMsg] = useState(null)

    
    const [formMode, setFormMode] = useState(null)
    const [editingBrand, setEditingBrand] = useState(null)
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [saving, setSaving] = useState(false)
    const [formError, setFormError] = useState(null)

    const [deletingBrand, setDeletingBrand] = useState(null)
    const [deleting, setDeleting] = useState(false)
    const [deleteError, setDeleteError] = useState(null)

    useEffect(() => {
        const loadBrands = async () => {
            setLoading(true)
            setErrorMsg(null)

            try {
                const data = await AdminService.GetBrandsService()
                setBrands(data.data)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadBrands()
    }, [reloadCount])

    const openAdd = () => {
        setSuccessMsg(null)
        setName("")
        setDescription("")
        setFormError(null)
        setEditingBrand(null)
        setFormMode("add")
    }

    const openEdit = (brand) => {
        setSuccessMsg(null)
        setName(brand.name || "")
        setDescription(brand.description || "")
        setFormError(null)
        setEditingBrand(brand)
        setFormMode("edit")
    }

    const closeForm = () => {
        setFormMode(null)
        setEditingBrand(null)
    }

    const handleSave = async () => {
        if (name.trim() === "") {
            setFormError("Please write the brand name.")
            return
        }

        setSaving(true)
        setFormError(null)

        const body = { name: name.trim() }

        if (description.trim() !== "") {
            body.description = description.trim()
        }

        try {
            if (formMode === "add") {
                await AdminService.AddBrandService(body)
                setSuccessMsg("The brand was added.")
            } else {
                await AdminService.UpdateBrandService(editingBrand.id, body)
                setSuccessMsg("The brand was updated.")
            }

            closeForm()
            setReloadCount(reloadCount + 1)
        } catch (err) {
            setFormError(err.message)
        } finally {
            setSaving(false)
        }
    }

    const handleCloseDelete = () => {
        setDeletingBrand(null)
        setDeleteError(null)
    }

    const handleDelete = async () => {
        setDeleting(true)
        setDeleteError(null)

        try {
            await AdminService.DeleteBrandService(deletingBrand.id)

            handleCloseDelete()
            setSuccessMsg("The brand was deleted.")
            setReloadCount(reloadCount + 1)
        } catch (err) {
            setDeleteError(err.message)
        } finally {
            setDeleting(false)
        }
    }

    return (
        <DashboardLayout title="Brands">

            <div className="d-flex justify-content-between align-items-center mb-3">
                <p className="text-muted mb-0">Total brands: {brands.length}</p>

                <button
                    type="button"
                    className="btn text-white"
                    style={{ backgroundColor: "var(--pink-color)" }}
                    onClick={openAdd}
                >
                    Add Brand
                </button>
            </div>

            {
                successMsg
                    ? <div className="alert alert-success">{successMsg}</div>
                    : <></>
            }

            {
                loading
                    ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                    : errorMsg
                        ? <p className="text-danger text-center py-5">{errorMsg}</p>
                        : brands.length === 0
                            ? <p className="text-muted text-center py-5">There are no brands yet.</p>
                            : <div className="bg-body border rounded">
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>Name</th>
                                                <th>Description</th>
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                brands.map((brand) => (
                                                    <tr key={brand.id}>
                                                        <td>{brand.id}</td>
                                                        <td>{brand.name || "-"}</td>
                                                        <td>{brand.description || "-"}</td>
                                                        <td className="text-nowrap text-end">
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-secondary btn-sm me-2"
                                                                title="Edit"
                                                                onClick={() => openEdit(brand)}
                                                            >
                                                                <FiEdit2 />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger btn-sm"
                                                                title="Delete"
                                                                onClick={() => { setSuccessMsg(null); setDeletingBrand(brand) }}
                                                            >
                                                                <FiTrash2 />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div>
            }

            
            <Modal show={formMode !== null} onHide={closeForm} centered>
                <Modal.Header>
                    <Modal.Title>{formMode === "add" ? "Add Brand" : "Edit Brand"}</Modal.Title>
                    <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={closeForm}></button>
                </Modal.Header>
                <Modal.Body>
                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Description (optional)</label>
                        <textarea className="form-control" rows="3" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
                    </div>
                    {
                        formError
                            ? <p className="text-danger small mb-0">{formError}</p>
                            : <></>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="soft" onClick={closeForm}>Cancel</Button>
                    <Button variant="danger" disabled={saving} onClick={handleSave}>
                        {saving ? "Saving..." : "Save"}
                    </Button>
                </Modal.Footer>
            </Modal>

            <Modal show={deletingBrand !== null} onHide={handleCloseDelete} centered>
                <Modal.Header>
                    <Modal.Title>Delete Brand</Modal.Title>
                    <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={handleCloseDelete}></button>
                </Modal.Header>
                <Modal.Body>
                    <p className="mb-0">
                        Are you sure you want to delete "{deletingBrand ? (deletingBrand.name || "#" + deletingBrand.id) : ""}"?
                    </p>
                    {
                        deleteError
                            ? <p className="text-danger small mt-2 mb-0">{deleteError}</p>
                            : <></>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="soft" onClick={handleCloseDelete}>Cancel</Button>
                    <Button variant="danger" disabled={deleting} onClick={handleDelete}>
                        {deleting ? "Deleting..." : "Delete"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </DashboardLayout>
    )
}

export default DashBrands
