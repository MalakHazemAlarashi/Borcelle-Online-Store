import { useState, useEffect } from "react"
import { Modal, Button } from "react-bootstrap"
import { useTranslation } from "react-i18next"
import DashboardLayout from "../../Layouts/DashboardLayout"
import NameFormModal from "../../components/NameFormModal"
import { AdminService } from "../../Services/Adminservice"
import { FiEdit2, FiTrash2 } from "react-icons/fi"


const loadAllCities = async () => {
    let allCities = []
    let page = 1
    let lastPage = 1

    while (page <= lastPage) {
        const data = await AdminService.GetCitiesService({ page: page })
        allCities = [...allCities, ...data.data]
        lastPage = data.meta.last_page
        page = page + 1
    }

    return allCities
}

const DashMunicipals = () => {
    const { t } = useTranslation()

    const [municipals, setMunicipals] = useState([])
    const [meta, setMeta] = useState(null)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    const [reloadCount, setReloadCount] = useState(0)

    
    const [successMsg, setSuccessMsg] = useState(null)
    const [actionError, setActionError] = useState(null)

    
    const [cities, setCities] = useState([])

    
    const [showAdd, setShowAdd] = useState(false)
    const [editingMunicipal, setEditingMunicipal] = useState(null)
    const [deletingMunicipal, setDeletingMunicipal] = useState(null)
    const [deleting, setDeleting] = useState(false)
    const [deleteError, setDeleteError] = useState(null)

    useEffect(() => {
        const loadMunicipals = async () => {
            setLoading(true)
            setErrorMsg(null)

            try {
                const data = await AdminService.GetMunicipalsService()
                setMunicipals(data.data)
                setMeta(data.meta)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadMunicipals()
    }, [reloadCount])

    
    
    const handleOpenAdd = async () => {
        setSuccessMsg(null)
        setActionError(null)

        try {
            const allCities = await loadAllCities()

            if (allCities.length === 0) {
                setActionError(t("dash_add_city_first"))
                return
            }

            setCities(allCities)
            setShowAdd(true)
        } catch (err) {
            setActionError(err.message)
        }
    }

    const handleAdd = async (names) => {
        await AdminService.AddMunicipalService({
            city_id: Number(names.selected),
            en: { name: names.en },
            ar: { name: names.ar }
        })

        setShowAdd(false)
        setSuccessMsg(t("dash_municipal_added"))
        setReloadCount(reloadCount + 1)
    }

    
    
    const handleOpenEdit = async (municipal) => {
        setSuccessMsg(null)
        setActionError(null)

        try {
            const data = await AdminService.GetMunicipalDetailsService(municipal.id)
            setEditingMunicipal(data.data)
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

        await AdminService.UpdateMunicipalService(editingMunicipal.id, body)

        setEditingMunicipal(null)
        setSuccessMsg(t("dash_municipal_updated"))
        setReloadCount(reloadCount + 1)
    }

    
    const handleCloseDelete = () => {
        setDeletingMunicipal(null)
        setDeleteError(null)
    }

    const handleDelete = async () => {
        setDeleting(true)
        setDeleteError(null)

        try {
            await AdminService.DeleteMunicipalService(deletingMunicipal.id)

            handleCloseDelete()
            setSuccessMsg(t("dash_municipal_deleted"))
            setReloadCount(reloadCount + 1)
        } catch (err) {
            setDeleteError(err.message)
        } finally {
            setDeleting(false)
        }
    }

    return (
        <DashboardLayout title={t("municipals")}>

            <div className="d-flex justify-content-between align-items-center mb-3">
                <p className="text-muted mb-0">
                    {meta ? t("dash_total_municipals", { total: meta.total }) : ""}
                </p>

                <button
                    type="button"
                    className="btn text-white"
                    style={{ backgroundColor: "var(--pink-color)" }}
                    onClick={handleOpenAdd}
                >
                    {t("dash_add_municipal")}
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
                        : municipals.length === 0
                            ? <p className="text-muted text-center py-5">{t("dash_no_municipals")}</p>
                            : <div className="bg-body border rounded">
                                
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle mb-0">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>{t("dash_municipal_name")}</th>
                                                <th>{t("dash_municipal_city")}</th>
                                                <th></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                municipals.map((municipal) => (
                                                    <tr key={municipal.id}>
                                                        <td>{municipal.id}</td>
                                                        
                                                        <td>{municipal.name || "-"}</td>
                                                        <td>{municipal.city ? municipal.city.name : "-"}</td>
                                                        <td className="text-nowrap text-end">
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-secondary btn-sm me-2"
                                                                aria-label={t("dash_edit")}
                                                                title={t("dash_edit")}
                                                                onClick={() => handleOpenEdit(municipal)}
                                                            >
                                                                <FiEdit2 />
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-danger btn-sm"
                                                                aria-label={t("dash_delete")}
                                                                title={t("dash_delete")}
                                                                onClick={() => { setSuccessMsg(null); setActionError(null); setDeletingMunicipal(municipal) }}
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
                    ? <p className="text-muted small mt-3">{t("dash_municipals_limit", { count: municipals.length })}</p>
                    : <></>
            }

            
            {
                showAdd
                    ? <NameFormModal
                        title={t("dash_add_municipal")}
                        mode="add"
                        selectOptions={cities.map((city) => ({ value: city.id, label: city.name }))}
                        selectLabel={t("dash_municipal_city")}
                        selectError={t("dash_pick_city")}
                        onSave={handleAdd}
                        onClose={() => setShowAdd(false)}
                    />
                    : <></>
            }

            {
                editingMunicipal
                    ? <NameFormModal
                        title={t("dash_edit_municipal")}
                        mode="edit"
                        currentName={editingMunicipal.name}
                        note={editingMunicipal.city ? t("dash_municipal_current_city", { name: editingMunicipal.city.name }) : t("dash_municipal_no_city")}
                        onSave={handleEdit}
                        onClose={() => setEditingMunicipal(null)}
                    />
                    : <></>
            }

            <Modal show={deletingMunicipal !== null} onHide={handleCloseDelete} centered>
                <Modal.Header>
                    <Modal.Title>{t("dash_delete_municipal")}</Modal.Title>
                    
                    <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={handleCloseDelete}></button>
                </Modal.Header>
                <Modal.Body>
                    <p className="mb-0">
                        {t("dash_delete_municipal_question", { name: deletingMunicipal ? (deletingMunicipal.name || "#" + deletingMunicipal.id) : "" })}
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

export default DashMunicipals
