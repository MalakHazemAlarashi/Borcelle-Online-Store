import { useState, useEffect } from "react"
import { Link } from "react-router"
import { useTranslation } from "react-i18next"
import DashboardLayout from "../../Layouts/DashboardLayout"
import DashOrdersTable from "../../components/DashOrdersTable"
import { AdminService } from "../../Services/Adminservice"
import { FiList } from "react-icons/fi"

const latestCount = 5
const maxBars = 8
const ringRadius = 40
const ringLength = 2 * Math.PI * ringRadius

const maxOrdersPages = 20
const productsPagesToLoad = 5
const cacheTime = 120000

let cache = null

const fetchOverview = async () => {
    const firstOrders = await AdminService.GetOrdersService({ page: 1 })
    const lastOrdersPage = firstOrders.meta.last_page || 1
    let pagesToLoad = []

    if (lastOrdersPage <= maxOrdersPages) {
        pagesToLoad = Array.from({ length: lastOrdersPage }, (_, index) => index + 1)
    } else {
        const step = (lastOrdersPage - 1) / (maxOrdersPages - 1)
        pagesToLoad = Array.from({ length: maxOrdersPages }, (_, index) => Math.round(1 + index * step))
    }

    let orderItems = []

    for (const page of pagesToLoad) {
        const data = page === 1 ? firstOrders : await AdminService.GetOrdersService({ page: page })
        orderItems = [...orderItems, ...data.data]
    }

    const firstProducts = await AdminService.GetProductsService({ page: 1 })
    const lastProductsPage = Math.min(firstProducts.meta.last_page || 1, productsPagesToLoad)
    let productItems = [...firstProducts.data]

    for (let page = 2; page <= lastProductsPage; page++) {
        const data = await AdminService.GetProductsService({ page: page })
        productItems = [...productItems, ...data.data]
    }

    const categoriesPage = await AdminService.GetCategoriesService({ page: 1 })

    return {
        totalOrders: firstOrders.meta.total,
        orderItems: orderItems,
        totalProducts: firstProducts.meta.total,
        productItems: productItems,
        totalCategories: categoriesPage.meta.total
    }
}

const getOverview = () => {
    if (!cache || Date.now() - cache.time > cacheTime) {
        const promise = fetchOverview().catch((err) => {
            cache = null
            throw err
        })
        cache = { time: Date.now(), promise: promise }
    }

    return cache.promise
}

const Ring = ({ title, number, percent, caption }) => {
    const offset = ringLength - (ringLength * percent) / 100

    return (
        <div className="bg-body border rounded p-3 h-100 d-flex align-items-center gap-3">
            <div className="position-relative flex-shrink-0" style={{ width: "96px", height: "96px" }}>
                <svg width="96" height="96" viewBox="0 0 96 96" style={{ transform: "rotate(-90deg)" }}>
                    <circle cx="48" cy="48" r={ringRadius} fill="none" stroke="var(--bs-border-color)" strokeWidth="9" />
                    <circle
                        cx="48"
                        cy="48"
                        r={ringRadius}
                        fill="none"
                        stroke="var(--pink-color)"
                        strokeWidth="9"
                        strokeLinecap="round"
                        strokeDasharray={ringLength}
                        strokeDashoffset={offset}
                        style={{ transition: "stroke-dashoffset 0.8s ease" }}
                    />
                </svg>
                <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center fw-bold fs-5">
                    {Math.round(percent)}%
                </div>
            </div>
            <div>
                <div className="text-muted">{title}</div>
                <div className="fs-2 fw-bold lh-1 my-1">{number}</div>
                <small className="text-muted">{caption}</small>
            </div>
        </div>
    )
}

const Overview = () => {
    const { t } = useTranslation()

    const [overview, setOverview] = useState(null)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    useEffect(() => {
        let isMounted = true

        getOverview()
            .then((data) => {
                if (isMounted) setOverview(data)
            })
            .catch((err) => {
                if (isMounted) setErrorMsg(err.message)
            })
            .finally(() => {
                if (isMounted) setLoading(false)
            })

        return () => {
            isMounted = false
        }
    }, [])

    const orderItems = overview ? overview.orderItems : []
    const productItems = overview ? overview.productItems : []
    const totalOrders = overview ? overview.totalOrders : 0
    const totalProducts = overview ? overview.totalProducts : 0
    const totalCategories = overview ? overview.totalCategories : 0

    const acceptedOrders = orderItems.filter((order) => order.status === "ACCEPTED").length
    const categorizedProducts = productItems.filter((product) => product.category).length
    const latestOrders = [...orderItems].sort((a, b) => b.id - a.id).slice(0, latestCount)

    const counts = {}
    productItems.forEach((product) => {
        const name = product.category && product.category.name ? product.category.name : "No category"
        counts[name] = (counts[name] || 0) + 1
    })

    const bars = Object.entries(counts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, maxBars)

    const biggestBar = bars.length > 0 ? bars[0].count : 1
    const acceptedPercent = orderItems.length > 0 ? (acceptedOrders / orderItems.length) * 100 : 0
    const categorizedPercent = productItems.length > 0 ? (categorizedProducts / productItems.length) * 100 : 0

    return (
        <DashboardLayout title={t("dash_overview")}>
            {
                loading
                    ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                    : errorMsg
                        ? <p className="text-danger text-center py-5">{errorMsg.toLowerCase().includes("too many") ? "Too many requests. Please wait one minute, then refresh the page." : errorMsg}</p>
                        : <>
                            <div className="row g-3 mb-4">
                                <div className="col-12 col-md-6 col-xl-4">
                                    <Ring
                                        title={t("orders")}
                                        number={totalOrders}
                                        percent={acceptedPercent}
                                        caption={`${acceptedOrders} ${t("status_accepted", { defaultValue: "Accepted" }).toLowerCase()} / ${orderItems.length}`}
                                    />
                                </div>
                                <div className="col-12 col-md-6 col-xl-4">
                                    <Ring
                                        title={t("products", { defaultValue: "Products" })}
                                        number={totalProducts}
                                        percent={categorizedPercent}
                                        caption={`${categorizedProducts} / ${productItems.length} ${t("dash_with_category", { defaultValue: "with a category" })}`}
                                    />
                                </div>
                                <div className="col-12 col-xl-4">
                                    <div className="bg-body border rounded p-3 h-100 d-flex align-items-center gap-3">
                                        <div
                                            className="rounded-circle bg-body-secondary d-flex align-items-center justify-content-center flex-shrink-0"
                                            style={{ width: "96px", height: "96px", color: "var(--pink-color)" }}
                                        >
                                            <FiList size={36} />
                                        </div>
                                        <div>
                                            <div className="text-muted">{t("categories")}</div>
                                            <div className="fs-2 fw-bold lh-1 my-1">{totalCategories}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-body border rounded p-3 p-md-4 mb-4">
                                <h5 className="mb-3">{t("dash_products_per_category", { defaultValue: "Products per category" })}</h5>
                                {
                                    bars.length === 0
                                        ? <p className="text-muted mb-0">{t("dash_no_products", { defaultValue: "No products yet" })}</p>
                                        : bars.map((bar) => (
                                            <div key={bar.name} className="d-flex align-items-center gap-3 mb-2">
                                                <div className="text-truncate text-muted small" style={{ width: "130px", flexShrink: 0 }} title={bar.name}>
                                                    {bar.name}
                                                </div>
                                                <div className="flex-grow-1 bg-body-secondary rounded" style={{ height: "22px" }}>
                                                    <div
                                                        className="rounded h-100"
                                                        style={{
                                                            width: `${(bar.count / biggestBar) * 100}%`,
                                                            backgroundColor: "var(--pink-color)",
                                                            transition: "width 0.8s ease"
                                                        }}
                                                    ></div>
                                                </div>
                                                <div className="fw-bold" style={{ width: "36px", textAlign: "end" }}>{bar.count}</div>
                                            </div>
                                        ))
                                }
                            </div>

                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="mb-0">{t("dash_latest_orders")}</h5>
                                <Link to="/dashboard/orders" className="text-decoration-none" style={{ color: "var(--pink-color)" }}>
                                    {t("dash_view_all")}
                                </Link>
                            </div>

                            {
                                latestOrders.length === 0
                                    ? <p className="text-muted text-center py-4">{t("dash_no_orders")}</p>
                                    : <DashOrdersTable orders={latestOrders} />
                            }
                        </>
            }
        </DashboardLayout>
    )
}

export default Overview