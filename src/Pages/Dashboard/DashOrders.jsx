import { useState, useEffect } from "react"
import { Modal, Button } from "react-bootstrap"
import { useTranslation } from "react-i18next"
import DashboardLayout from "../../Layouts/DashboardLayout"
import Pagination from "../../components/Pagination"
import DashOrdersTable from "../../components/DashOrdersTable"
import OrderDetailsModal from "../../components/OrderDetailsModal"
import CreateOrderModal from "../../components/CreateOrderModal"
import { AdminService } from "../../Services/Adminservice"

const DashOrders = () => {
    const { t } = useTranslation()

    const [orders, setOrders] = useState([])
    const [meta, setMeta] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    const [reloadCount, setReloadCount] = useState(0)

    
    const [successMsg, setSuccessMsg] = useState(null)

    
    const [showCreate, setShowCreate] = useState(false)
    const [viewingOrder, setViewingOrder] = useState(null)
    const [deletingOrder, setDeletingOrder] = useState(null)
    const [deleting, setDeleting] = useState(false)
    const [deleteError, setDeleteError] = useState(null)

    
    useEffect(() => {
        const loadOrders = async () => {
            setLoading(true)
            setErrorMsg(null)

            try {
                const data = await AdminService.GetOrdersService({ page: currentPage })
                setOrders(data.data)
                setMeta(data.meta)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadOrders()
    }, [currentPage, reloadCount])

    
    const handleCreate = async (customerId, addressId) => {
        await AdminService.CreateOrderService({ customer_id: customerId, address_id: addressId })

        setShowCreate(false)
        setSuccessMsg(t("dash_order_added"))

        
        try {
            const data = await AdminService.GetOrdersService({ page: 1 })
            setCurrentPage(data.meta.last_page)
        } catch {
            
        }

        setReloadCount(reloadCount + 1)
    }

    
    const handleStatusSaved = () => {
        setViewingOrder(null)
        setSuccessMsg(t("dash_order_status_updated"))
        setReloadCount(reloadCount + 1)
    }

    
    const handleCloseDelete = () => {
        setDeletingOrder(null)
        setDeleteError(null)
    }

    const handleDelete = async () => {
        setDeleting(true)
        setDeleteError(null)

        try {
            await AdminService.DeleteOrderService(deletingOrder.id)

            handleCloseDelete()
            setSuccessMsg(t("dash_order_deleted"))

            
            if (orders.length === 1 && currentPage > 1) {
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
        <DashboardLayout title={t("orders")}>

            <div className="d-flex justify-content-between align-items-center mb-3">
                <p className="text-muted mb-0">
                    {meta ? t("dash_total_orders", { total: meta.total }) : ""}
                </p>

                <button
                    type="button"
                    className="btn text-white"
                    style={{ backgroundColor: "var(--pink-color)" }}
                    onClick={() => { setSuccessMsg(null); setShowCreate(true) }}
                >
                    {t("dash_add_order")}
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
                        : orders.length === 0
                            ? <p className="text-muted text-center py-5">{t("dash_no_orders")}</p>
                            : <DashOrdersTable
                                orders={orders}
                                onView={(order) => { setSuccessMsg(null); setViewingOrder(order) }}
                                onDelete={(order) => { setSuccessMsg(null); setDeletingOrder(order) }}
                            />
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
                showCreate
                    ? <CreateOrderModal onSave={handleCreate} onClose={() => setShowCreate(false)} />
                    : <></>
            }

            {
                viewingOrder
                    ? <OrderDetailsModal
                        orderId={viewingOrder.id}
                        onStatusSaved={handleStatusSaved}
                        onClose={() => setViewingOrder(null)}
                    />
                    : <></>
            }

            <Modal show={deletingOrder !== null} onHide={handleCloseDelete} centered>
                <Modal.Header>
                    <Modal.Title>{t("dash_delete_order")}</Modal.Title>
                    
                    <button type="button" className="btn-close" aria-label="Close" style={{ margin: 0, marginInlineStart: "auto" }} onClick={handleCloseDelete}></button>
                </Modal.Header>
                <Modal.Body>
                    <p className="mb-0">
                        {t("dash_delete_order_question", { id: deletingOrder ? deletingOrder.id : "" })}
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

export default DashOrders
