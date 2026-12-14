import { useState, useEffect } from "react"
import { Modal, Button } from "react-bootstrap"
import DashboardLayout from "../../Layouts/DashboardLayout"
import Pagination from "../../components/Pagination"
import { AdminService } from "../../Services/Adminservice"
import { FiEdit2, FiTrash2, FiEye } from "react-icons/fi"

const emptyForm = {
    sku: "",
    price: "",
    category_id: "",
    en_name: "",
    en_description: "",
    ar_name: "",
    ar_description: "",
    image: null
}

const DashProducts = () => {
    const [products, setProducts] = useState([])
    const [meta, setMeta] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)
    const [reloadCount, setReloadCount] = useState(0)
    const [successMsg, setSuccessMsg] = useState(null)
    const [actionError, setActionError] = useState(null)
    const [categories, setCategories] = useState([])

    
    const [formMode, setFormMode] = useState(null)
    const [editingProduct, setEditingProduct] = useState(null)
    const [form, setForm] = useState(emptyForm)
    const [saving, setSaving] = useState(false)
    const [formError, setFormError] = useState(null)

    const [deletingProduct, setDeletingProduct] = useState(null)
    const [deleting, setDeleting] = useState(false)
    const [deleteError, setDeleteError] = useState(null)

    
    const [viewingProduct, setViewingProduct] = useState(null)
    const [viewLoadingId, setViewLoadingId] = useState(null)

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true)
            setErrorMsg(null)

            try {
                const data = await AdminService.GetProductsService({ page: currentPage })
                setProducts(data.data)
                setMeta(data.meta)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [currentPage, reloadCount])

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const first = await AdminService.GetCategoriesService({ page: 1 })
                let all = first.data

                for (let page = 2; page <= first.meta.last_page; page++) {
                    const next = await AdminService.GetCategoriesService({ page: page })
                    all = all.concat(next.data)
                }

                setCategories(all)
            } catch {
                
            }
        }

        loadCategories()
    }, [])

    const changeField = (field, value) => {
        setForm({ ...form, [field]: value })
    }

    const handleView = async (product) => {
        setSuccessMsg(null)
        setActionError(null)
        setViewLoadingId(product.id)

        try {
            const data = await AdminService.GetProductDetailsService(product.id)
            setViewingProduct(data.data)
        } catch (err) {
            setActionError(err.message)
        } finally {
            setViewLoadingId(null)
        }
    }

    const openAdd = () => {
        setSuccessMsg(null)
        setActionError(null)
        setForm(emptyForm)
        setFormError(null)
        setEditingProduct(null)
        setFormMode("add")
    }

    const openEdit = (product) => {
        setSuccessMsg(null)
        setActionError(null)
        setForm({
            ...emptyForm,
            sku: product.sku || "",
            price: product.price || "",
            category_id: product.category ? product.category.id : "",
            en_name: product.name || "",
            en_description: product.description || ""
        })
        setFormError(null)
        setEditingProduct(product)
        setFormMode("edit")
    }

    const closeForm = () => {
        setFormMode(null)
        setEditingProduct(null)
    }

    const handleSave = async () => {
        if (formMode === "add") {
            if (form.sku.trim() === "" || form.price === "" || form.category_id === "" || form.en_name.trim() === "" || form.ar_name.trim() === "" || !form.image) {
                setFormError("Please fill the SKU, price, category, both names and choose an image.")
                return
            }
        }

        setSaving(true)
        setFormError(null)

        const body = new FormData()

        if (form.sku.trim() !== "") body.append("sku", form.sku.trim())
        if (form.price !== "") body.append("price", form.price)
        if (form.category_id !== "") body.append("category_id", form.category_id)
        if (form.en_name.trim() !== "") body.append("en[name]", form.en_name.trim())
        if (form.en_description.trim() !== "") body.append("en[description]", form.en_description.trim())
        if (form.ar_name.trim() !== "") body.append("ar[name]", form.ar_name.trim())
        if (form.ar_description.trim() !== "") body.append("ar[description]", form.ar_description.trim())
        if (form.image) body.append("image", form.image)

        try {
            if (formMode === "add") {
                await AdminService.AddProductService(body)
                setSuccessMsg("The product was added.")

                
                const newTotal = meta ? meta.total + 1 : 1
                const lastPage = Math.ceil(newTotal / 15)

                closeForm()

                if (lastPage !== currentPage) {
                    setCurrentPage(lastPage)
                } else {
                    setReloadCount(reloadCount + 1)
                }

                return
            }

            await AdminService.UpdateProductService(editingProduct.id, body)
            setSuccessMsg("The product was updated.")

            closeForm()
            setReloadCount(reloadCount + 1)
        } catch (err) {
            setFormError(err.message)
        } finally {
            setSaving(false)
        }
    }

    const handleCloseDelete = () => {
        setDeletingProduct(null)
        setDeleteError(null)
    }

    const handleDelete = async () => {
        setDeleting(true)
        setDeleteError(null)

        try {
            await AdminService.DeleteProductService(deletingProduct.id)

            handleCloseDelete()
            setSuccessMsg("The product was deleted.")

            if (products.length === 1 && currentPage > 1) {
                setCurrentPage(currentPage - 1)
            } else {
                setReloadCount(reloadCount + 1)
            }
        } catch (err) {
            setDeleteError(err.message)
        } finally {
            setDeleting(false)
        }
    }

    return (
        <DashboardLayout title="Products">

            <div className="d-flex justify-content-between align-items-center mb-3">
                <p className="text-muted mb-0">{meta ? "Total products: " + meta.total : ""}</p>

                <button
                    type="button"
                    className="btn text-white"
                    style={{ backgroundColor: "var(--pink-color)" }}
                    onClick={openAdd}
                >
                    Add Product
                </button>
            </div>

            {
                successMsg
                    ? <div className="alert alert-success">{successMsg}</div>
                    : <></>
            }

            {
                actionError
                    ? <div className="alert alert-danger">{actionError}</div>
                    : <></>
            }

            {
                loading
                    ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                    : errorMsg
                        ? <p className="text-danger text-center py-5">{errorMsg}</p>
                        : products.length === 0
                            ? <p className="text-muted text-center py-5">There are no products yet.</p>
                            : <div className="bg-body border rounded">
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>Image</th>
                                                <th>Name</th>
                                                <th>SKU</th>
                                                <th>Price</th>
                                                <th>Category</th>
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                products.map((product) => (
                                                    <tr key={product.id}>
                                                        <td>{product.id}</td>
                                                        <td>
                                                            {
                                                                product.image
                                                                    ? <img src={product.image} alt={product.name} style={{ width: "48px", height: "48px", objectFit: "contain" }} />
                                                                    : "-"
                                                            }
                                                        </td>
                                                        <td>{product.name || "-"}</td>
                                                        <td>{product.sku || "-"}</td>
                                                        <td>${product.price}</td>
                                                        <td>{product.category ? product.category.name : "-"}</td>
                                                        <td className="text-end">
                                                            <div className="d-flex gap-2 justify-content-end">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-outline-primary btn-sm"
                                                                    title="View"
                                                                    disabled={viewLoadingId === product.id}
                                                                    onClick={() => handleView(product)}
                                                                >
                                                                    <FiEye />
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-outline-secondary btn-sm"
                                                                    title="Edit"
                                                                    onClick={() => openEdit(product)}
                                                                >
                                                                    <FiEdit2 />
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-outline-danger btn-sm"
                                                                    title="Delete"
                                                                    onClick={() => { setSuccessMsg(null); setActionError(null); setDeletingProduct(product) }}
                                                                >
                                                                    <FiTrash2 />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div>
            }

            {
                meta && meta.last_page > 1
                    ? <Pagination
                        currentPage={currentPage}
                        lastPage={meta.last_page}
                        onPageChange={setCurrentPage}
                    />
                    : <></>
            }

            
            <Modal show={viewingProduct !== null} onHide={() => setViewingProduct(null)} centered scrollable>
                <Modal.Header>
                    <Modal.Title>Product Details</Modal.Title>
                    <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={() => setViewingProduct(null)}></button>
                </Modal.Header>
                <Modal.Body>
                    {
                        viewingProduct
                            ? <>
                                {
                                    viewingProduct.image
                                        ? <img src={viewingProduct.image} alt={viewingProduct.name} className="mb-3" style={{ maxWidth: "100%", maxHeight: "180px", objectFit: "contain" }} />
                                        : <></>
                                }
                                <p className="mb-2"><strong>Name:</strong> {viewingProduct.name || "-"}</p>
                                <p className="mb-2"><strong>SKU:</strong> {viewingProduct.sku || "-"}</p>
                                <p className="mb-2"><strong>Price:</strong> ${viewingProduct.price}</p>
                                <p className="mb-2"><strong>Category:</strong> {viewingProduct.category ? viewingProduct.category.name : "-"}</p>
                                <p className="mb-2"><strong>Brand:</strong> {viewingProduct.brand ? (viewingProduct.brand.name || "#" + viewingProduct.brand.id) : "-"}</p>
                                <p className="mb-2"><strong>Description:</strong> {viewingProduct.description || "-"}</p>
                                {
                                    viewingProduct.images && viewingProduct.images.length > 0
                                        ? <>
                                            <p className="mb-1"><strong>More images:</strong></p>
                                            <div className="d-flex flex-wrap gap-2">
                                                {
                                                    viewingProduct.images.map((img, index) => (
                                                        <img key={index} src={img} alt={viewingProduct.name} style={{ width: "70px", height: "70px", objectFit: "contain" }} />
                                                    ))
                                                }
                                            </div>
                                        </>
                                        : <></>
                                }
                            </>
                            : <></>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="soft" onClick={() => setViewingProduct(null)}>Close</Button>
                </Modal.Footer>
            </Modal>

            <Modal show={formMode !== null} onHide={closeForm} centered scrollable>
                <Modal.Header>
                    <Modal.Title>{formMode === "add" ? "Add Product" : "Edit Product"}</Modal.Title>
                    <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={closeForm}></button>
                </Modal.Header>
                <Modal.Body>
                    <div className="row g-3">
                        <div className="col-6">
                            <label className="form-label">SKU</label>
                            <input type="text" className="form-control" value={form.sku} onChange={(e) => changeField("sku", e.target.value)} />
                        </div>
                        <div className="col-6">
                            <label className="form-label">Price</label>
                            <input type="number" className="form-control" value={form.price} onChange={(e) => changeField("price", e.target.value)} />
                        </div>
                        <div className="col-12">
                            <label className="form-label">Category</label>
                            <select className="form-select" value={form.category_id} onChange={(e) => changeField("category_id", e.target.value)}>
                                <option value="">Choose a category</option>
                                {
                                    categories.map((category) => (
                                        <option key={category.id} value={category.id}>{category.name || "#" + category.id}</option>
                                    ))
                                }
                            </select>
                        </div>
                        <div className="col-12">
                            <label className="form-label">English name</label>
                            <input type="text" className="form-control" value={form.en_name} onChange={(e) => changeField("en_name", e.target.value)} />
                        </div>
                        <div className="col-12">
                            <label className="form-label">English description</label>
                            <textarea className="form-control" rows="2" value={form.en_description} onChange={(e) => changeField("en_description", e.target.value)}></textarea>
                        </div>
                        <div className="col-12">
                            <label className="form-label">Arabic name</label>
                            <input type="text" className="form-control" dir="rtl" value={form.ar_name} onChange={(e) => changeField("ar_name", e.target.value)} />
                        </div>
                        <div className="col-12">
                            <label className="form-label">Arabic description</label>
                            <textarea className="form-control" rows="2" dir="rtl" value={form.ar_description} onChange={(e) => changeField("ar_description", e.target.value)}></textarea>
                        </div>
                        <div className="col-12">
                            <label className="form-label">Image (jpg or png){formMode === "edit" ? " - leave empty to keep the old one" : ""}</label>
                            <input type="file" className="form-control" accept="image/png, image/jpeg" onChange={(e) => changeField("image", e.target.files[0] || null)} />
                        </div>
                    </div>
                    {
                        formError
                            ? <p className="text-danger small mt-3 mb-0">{formError}</p>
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

            <Modal show={deletingProduct !== null} onHide={handleCloseDelete} centered>
                <Modal.Header>
                    <Modal.Title>Delete Product</Modal.Title>
                    <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={handleCloseDelete}></button>
                </Modal.Header>
                <Modal.Body>
                    <p className="mb-0">
                        Are you sure you want to delete "{deletingProduct ? (deletingProduct.name || "#" + deletingProduct.id) : ""}"?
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

export default DashProducts
