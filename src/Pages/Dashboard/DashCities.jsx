import { useState, useEffect } from "react"
import { Modal, Button } from "react-bootstrap"
import { useTranslation } from "react-i18next"
import DashboardLayout from "../../Layouts/DashboardLayout"
import Pagination from "../../components/Pagination"
import NameFormModal from "../../components/NameFormModal"
import { AdminService } from "../../Services/Adminservice"
import { FiEdit2, FiTrash2 } from "react-icons/fi"

const DashCities = () => {
    const { t } = useTranslation()

    const [cities, setCities] = useState([])
    const [meta, setMeta] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    const [reloadCount, setReloadCount] = useState(0)

    
    const [successMsg, setSuccessMsg] = useState(null)
    const [actionError, setActionError] = useState(null)

    
    const [showAdd, setShowAdd] = useState(false)
    const [editingCity, setEditingCity] = useState(null)
    const [deletingCity, setDeletingCity] = useState(null)
    const [deleting, setDeleting] = useState(false)
    const [deleteError, setDeleteError] = useState(null)

    useEffect(() => {
        const loadCities = async () => {
            setLoading(true)
            setErrorMsg(null)

            try {
                const data = await AdminService.GetCitiesService({ page: currentPage })
                setCities(data.data)
                setMeta(data.meta)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadCities()
    }, [currentPage, reloadCount])

    
    const handleAdd = async (names) => {
        await AdminService.AddCityService({ en: { name: names.en }, ar: { name: names.ar } })

        setShowAdd(false)
        setSuccessMsg(t("dash_city_added"))
        setReloadCount(reloadCount + 1)
    }

    
    
    const handleOpenEdit = async (city) => {
        setSuccessMsg(null)
        setActionError(null)

        try {
            const data = await AdminService.GetCityDetailsService(city.id)
            setEditingCity(data.data)
        } catch (err) {
            setActionError(err.message)
        }
    }

    const handleEdit = async (names) => {
        
        const body = {}

        if (names.en !== "") {
            body.en = { name: names.en }
        }

        if (names.ar !== "") {
            body.ar = { name: names.ar }
        }

        await AdminService.UpdateCityService(editingCity.id, body)

        setEditingCity(null)
        setSuccessMsg(t("dash_city_updated"))
        setReloadCount(reloadCount + 1)
    }

    
    const handleCloseDelete = () => {
        setDeletingCity(null)
        setDeleteError(null)
    }

    const handleDelete = async () => {
        setDeleting(true)
        setDeleteError(null)

        try {
            await AdminService.DeleteCityService(deletingCity.id)

            handleCloseDelete()
            setSuccessMsg(t("dash_city_deleted"))

            
            if (cities.length === 1 && currentPage > 1) {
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
        <DashboardLayout title={t("cities")}>

            <div className="d-flex justify-content-between align-items-center mb-3">
                <p className="text-muted mb-0">
                    {meta ? t("dash_total_cities", { total: meta.total }) : ""}
                </p>

                <button
                    type="button"
                    className="btn text-white"
                    style={{ backgroundColor: "var(--pink-color)" }}
                    onClick={() => { setSuccessMsg(null); setActionError(null); setShowAdd(true) }}
                >
                    {t("dash_add_city")}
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
                        : cities.length === 0
                            ? <p className="text-muted text-center py-5">{t("dash_no_cities")}</p>
                            : <div className="bg-body border rounded">
                                
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>{t("dash_city_name")}</th>
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                cities.map((city) => (
                                                    <tr key={city.id}>
                                                        <td>{city.id}</td>
                                                        
                                                        <td>{city.name || "-"}</td>
                                                        <td className="text-nowrap text-end">
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-secondary btn-sm me-2"
                                                                aria-label={t("dash_edit")}
                                                                title={t("dash_edit")}
                                                                onClick={() => handleOpenEdit(city)}
                                                            >
                                                                <FiEdit2 />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger btn-sm"
                                                                aria-label={t("dash_delete")}
                                                                title={t("dash_delete")}
                                                                onClick={() => { setSuccessMsg(null); setActionError(null); setDeletingCity(city) }}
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
                    ? <NameFormModal title={t("dash_add_city")} mode="add" onSave={handleAdd} onClose={() => setShowAdd(false)} />
                    : <></>
            }

            {
                editingCity
                    ? <NameFormModal
                        title={t("dash_edit_city")}
                        mode="edit"
                        currentName={editingCity.name}
                        note={t("dash_city_municipals", { count: editingCity.municipals ? editingCity.municipals.length : 0 })}
                        onSave={handleEdit}
                        onClose={() => setEditingCity(null)}
                    />
                    : <></>
            }

            <Modal show={deletingCity !== null} onHide={handleCloseDelete} centered>
                <Modal.Header>
                    <Modal.Title>{t("dash_delete_city")}</Modal.Title>
                    
                    <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={handleCloseDelete}></button>
                </Modal.Header>
                <Modal.Body>
                    <p className="mb-0">
                        {t("dash_delete_city_question", { name: deletingCity ? (deletingCity.name || "#" + deletingCity.id) : "" })}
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

export default DashCities
