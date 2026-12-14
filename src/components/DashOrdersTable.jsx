import { useTranslation } from "react-i18next"
import { FiEye, FiEdit2, FiTrash2 } from "react-icons/fi"

const statusColors = { PENDING: "warning", ACCEPTED: "primary", CANCELED: "danger" }

const formatPrice = (number) => "$" + Number(Number(number).toFixed(2))

const prettyText = (text) => text.charAt(0) + text.slice(1).toLowerCase()

const DashOrdersTable = ({ orders, onView, onDelete }) => {
    const { t } = useTranslation()

    const showActions = onView !== undefined || onDelete !== undefined

    const statusText = (status) => t("status_" + status.toLowerCase(), { defaultValue: prettyText(status) })

    return (
        <div className="bg-body border rounded">
            <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>{t("dash_customer")}</th>
                            <th>{t("dash_total")}</th>
                            <th>{t("dash_payment")}</th>
                            <th>{t("dash_status")}</th>
                            {showActions ? <th></th> : <></>}
                        </tr>
                    </thead>
                    <tbody>
                        {
                            orders.map((order) => (
                                <tr key={order.id}>
                                    <td>{order.id}</td>
                                    <td>#{order.customer.id}</td>
                                    <td className="fw-bold">{formatPrice(order.grand_total)}</td>
                                    <td>
                                        <div>{statusText(order.payment_type)}</div>
                                        <small className="text-muted">{statusText(order.payment_status)}</small>
                                    </td>
                                    <td>
                                        <span className={"badge text-bg-" + (statusColors[order.status] || "secondary")}>
                                            {statusText(order.status)}
                                        </span>
                                    </td>
                                    {
                                        showActions
                                            ? <td className="text-end">
                                                <div className="d-flex gap-2 justify-content-end">
                                                    {
                                                        onView
                                                            ? <button
                                                                type="button"
                                                                className="btn btn-outline-secondary btn-sm"
                                                                aria-label={t("dash_view_details")}
                                                                title={t("dash_view_details")}
                                                                onClick={() => onView(order)}
                                                            >
                                                                <FiEye />
                                                            </button>
                                                            : <></>
                                                    }
                                                    {
                                                        onView
                                                            ? <button
                                                                type="button"
                                                                className="btn btn-outline-primary btn-sm"
                                                                aria-label={t("dash_change_status")}
                                                                title={t("dash_change_status")}
                                                                onClick={() => onView(order)}
                                                            >
                                                                <FiEdit2 />
                                                            </button>
                                                            : <></>
                                                    }
                                                    {
                                                        onDelete
                                                            ? <button
                                                                type="button"
                                                                className="btn btn-outline-danger btn-sm"
                                                                aria-label={t("dash_delete")}
                                                                title={t("dash_delete")}
                                                                onClick={() => onDelete(order)}
                                                            >
                                                                <FiTrash2 />
                                                            </button>
                                                            : <></>
                                                    }
                                                </div>
                                            </td>
                                            : <></>
                                    }
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default DashOrdersTable