import { useState, useEffect } from "react"
import { Container } from "react-bootstrap"
import { Link, Navigate } from "react-router"
import MainHomeLayout from "../Layouts/MainHomeLayout"
import OrderCard from "../components/OrderCard"
import Pagination from "../components/Pagination"
import { useAuth } from "../Contexts/AuthContext"
import { OrderService } from "../Services/Shopservice"

const Orders = () => {
    const { isLoggedIn } = useAuth()

    const [orders, setOrders] = useState([])
    const [meta, setMeta] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    useEffect(() => {
        
        if (!isLoggedIn) {
            return
        }

        const loadOrders = async () => {
            setLoading(true)
            setErrorMsg(null)

            try {
                const data = await OrderService.GetOrdersService({ page: currentPage })
                
                const newestFirst = [...data.data].sort((a, b) => b.id - a.id)
                setOrders(newestFirst)
                setMeta(data.meta)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadOrders()
        window.scrollTo(0, 0)
    }, [currentPage, isLoggedIn])

    
    const handleCanceled = (orderId, reason) => {
        setOrders(orders.map((order) =>
            order.id === orderId ? { ...order, status: "CANCELED", comment: reason } : order
        ))
    }

    
    if (!isLoggedIn) {
        return <Navigate to="/login" replace />
    }

    return (
        <MainHomeLayout>
            <Container className="py-4">
                <h4 className="fw-bold mb-4">My orders</h4>

                {
                    loading
                        ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                        : errorMsg
                            ? <p className="text-danger text-center py-5">{errorMsg}</p>
                            : orders.length === 0
                                ? <div className="text-center py-5">
                                    <p className="text-muted">You have no orders yet.</p>
                                    <Link to="/shop" className="btn btn-danger">Start shopping</Link>
                                </div>
                                : orders.map((order) => (
                                    <OrderCard key={order.id} order={order} onCanceled={handleCanceled} />
                                ))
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
            </Container>
        </MainHomeLayout>
    )
}

export default Orders
