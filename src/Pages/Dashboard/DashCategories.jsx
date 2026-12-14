import { useState, useEffect } from "react"
import { Modal, Button } from "react-bootstrap"
import { useTranslation } from "react-i18next"
import DashboardLayout from "../../Layouts/DashboardLayout"
import Pagination from "../../components/Pagination"
import CategoryFormModal from "../../components/CategoryFormModal"
import { AdminService } from "../../Services/Adminservice"
import { FiEdit2, FiTrash2, FiEye } from "react-icons/fi"

const DashCategories = () => {
    const { t } = useTranslation()

    const [categories, setCategories] = useState([])
    const [meta, setMeta] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    const [reloadCount, setReloadCount] = useState(0)

    const [successMsg, setSuccessMsg] = useState(null)
    const [actionError, setActionError] = useState(null)

    const [showAdd, setShowAdd] = useState(false)
    const [editingCategory, setEditingCategory] = useState(null)
    const [deletingCategory, setDeletingCategory] = useState(null)
    const [deleting, setDeleting] = useState(false)
    const [deleteError, setDeleteError] = useState(null)

    
    const [viewingCategory, setViewingCategory] = useState(null)
    const [viewLoadingId, setViewLoadingId] = useState(null)

    useEffect(() => {
        const loadCategories = async () => {
            setLoading(true)
            setErrorMsg(null)

            try {
                const data = await AdminService.GetCategoriesService({ page: currentPage })
                setCategories(data.data)
                setMeta(data.meta)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadCategories()
    }, [currentPage, reloadCount])

    
    const handleView = async (category) => {
        setSuccessMsg(null)
        setActionError(null)
        setViewLoadingId(category.id)

        try {
            const data = await AdminService.GetCategoryDetailsService(category.id)
            setViewingCategory(data.data)
        } catch (err) {
            setActionError(err.message)
        } finally {
            setViewLoadingId(null)
        }
    }

    
    const handleAdd = async (names) => {
        await AdminService.AddCategoryService({ en: { name: names.en }, ar: { name: names.ar } })

        setShowAdd(false)
        setSuccessMsg(t("dash_category_added"))
        setReloadCount(reloadCount + 1)
    }

    
    const handleEdit = async (names) => {
        const body = {}

        if (names.en !== "") {
            body.en = { name: names.en }
        }

        if (names.ar !== "") {
            body.ar = { name: names.ar }
        }

        await AdminService.UpdateCategoryService(editingCategory.id, body)

        setEditingCategory(null)
        setSuccessMsg(t("dash_category_updated"))
        setReloadCount(reloadCount + 1)
    }

    
    const handleCloseDelete = () => {
        setDeletingCategory(null)
        setDeleteError(null)
    }

    const handleDelete = async () => {
        setDeleting(true)
        setDeleteError(null)

        try {
            await AdminService.DeleteCategoryService(deletingCategory.id)

            handleCloseDelete()
            setSuccessMsg(t("dash_category_deleted"))

            if (categories.length === 1 && currentPage > 1) {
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
        <DashboardLayout title={t("categories")}>

            <div className="d-flex justify-content-between align-items-center mb-3">
                <p className="text-muted mb-0">
                    {meta ? t("dash_total_categories", { total: meta.total }) : ""}
                </p>

                <button
                    type="button"
                    className="btn text-white"
                    style={{ backgroundColor: "var(--pink-color)" }}
                    onClick={() => { setSuccessMsg(null); setActionError(null); setShowAdd(true) }}
                >
                    {t("dash_add_category")}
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
                        : categories.length === 0
                            ? <p className="text-muted text-center py-5">{t("dash_no_categories")}</p>
                            : <div className="bg-body border rounded">
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>{t("dash_category_name")}</th>
                                                <th>{t("dash_sub_categories")}</th>
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                categories.map((category) => (
                                                    <tr key={category.id}>
                                                        <td>{category.id}</td>
                                                        <td>{category.name || "-"}</td>
                                                        <td>{category.categories_count || 0}</td>
                                                        <td className="text-nowrap text-end">
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-primary btn-sm me-2"
                                                                title="View"
                                                                disabled={viewLoadingId === category.id}
                                                                onClick={() => handleView(category)}
                                                            >
                                                                <FiEye />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-secondary btn-sm me-2"
                                                                aria-label={t("dash_edit")}
                                                                title={t("dash_edit")}
                                                                onClick={() => { setSuccessMsg(null); setActionError(null); setEditingCategory(category) }}
                                                            >
                                                                <FiEdit2 />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger btn-sm"
                                                                aria-label={t("dash_delete")}
                                                                title={t("dash_delete")}
                                                                onClick={() => { setSuccessMsg(null); setActionError(null); setDeletingCategory(category) }}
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

            {
                meta && meta.last_page > 1
                    ? <Pagination
                        currentPage={currentPage}
                        lastPage={meta.last_page}
                        onPageChange={setCurrentPage}
                    />
                    : <></>
            }

            
            {
                showAdd
                    ? <CategoryFormModal mode="add" onSave={handleAdd} onClose={() => setShowAdd(false)} />
                    : <></>
            }

            {
                editingCategory
                    ? <CategoryFormModal
                        mode="edit"
                        currentName={editingCategory.name}
                        onSave={handleEdit}
                        onClose={() => setEditingCategory(null)}
                    />
                    : <></>
            }

            <Modal show={viewingCategory !== null} onHide={() => setViewingCategory(null)} centered>
                <Modal.Header>
                    <Modal.Title>Category Details</Modal.Title>
                    <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={() => setViewingCategory(null)}></button>
                </Modal.Header>
                <Modal.Body>
                    {
                        viewingCategory
                            ? <>
                                {
                                    viewingCategory.image
                                        ? <img src={viewingCategory.image} alt={viewingCategory.name} className="mb-3" style={{ maxWidth: "100%", maxHeight: "150px", objectFit: "contain" }} />
                                        : <></>
                                }
                                <p className="mb-2"><strong>Name:</strong> {viewingCategory.name || "-"}</p>
                                <p className="mb-2">
                                    <strong>Parent category:</strong> {viewingCategory.category ? viewingCategory.category.name : "None (main category)"}
                                </p>
                                <p className="mb-1"><strong>Sub-categories:</strong> {viewingCategory.categories_count || 0}</p>
                                {
                                    viewingCategory.categories && viewingCategory.categories.length > 0
                                        ? <ul className="mb-0">
                                            {
                                                viewingCategory.categories.map((sub) => (
                                                    <li key={sub.id}>{sub.name || "#" + sub.id}</li>
                                                ))
                                            }
                                        </ul>
                                        : <></>
                                }
                            </>
                            : <></>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="soft" onClick={() => setViewingCategory(null)}>Close</Button>
                </Modal.Footer>
            </Modal>

            <Modal show={deletingCategory !== null} onHide={handleCloseDelete} centered>
                <Modal.Header>
                    <Modal.Title>{t("dash_delete_category")}</Modal.Title>
                    <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={handleCloseDelete}></button>
                </Modal.Header>
                <Modal.Body>
                    <p className="mb-0">
                        {t("dash_delete_question", { name: deletingCategory ? (deletingCategory.name || "#" + deletingCategory.id) : "" })}
                    </p>
                    {
                        deleteError
                            ? <p className="text-danger small mt-2 mb-0">{deleteError}</p>
                            : <></>
                    }
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="soft" onClick={handleCloseDelete}>{t("dash_cancel")}</Button>
                    <Button variant="danger" disabled={deleting} onClick={handleDelete}>
                        {deleting ? t("dash_deleting") : t("dash_delete")}
                    </Button>
                </Modal.Footer>
            </Modal>
        </DashboardLayout>
    )
}

export default DashCategories
