import { useState, useEffect } from "react"
import { Container, Row, Col } from "react-bootstrap"
import { Link, Navigate, useNavigate } from "react-router"
import { FaCaretLeft } from "react-icons/fa"
import ProfileLayout from "../Layouts/ProfileLayout"
import ProductCard from "../components/ProductCard"
import Pagination from "../components/Pagination"
import { useAuth } from "../Contexts/AuthContext"
import { MyProductService } from "../Services/Shopservice"

const MyProducts = () => {
    const navigateTo = useNavigate()
    const { isLoggedIn } = useAuth()

    const [products, setProducts] = useState([])
    const [meta, setMeta] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    useEffect(() => {
        
        if (!isLoggedIn) {
            return
        }

        const loadProducts = async () => {
            setLoading(true)
            setErrorMsg(null)

            try {
                const data = await MyProductService.GetMyProductsService({ page: currentPage })
                setProducts(data.data)
                setMeta(data.meta)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadProducts()
        window.scrollTo(0, 0)
    }, [currentPage, isLoggedIn])

    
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
                    <span className="fs-5">My products</span>

                    <Link to="/profile/add-product" className="btn btn-light ms-auto">
                        Add product
                    </Link>
                </div>

                <div className="bg-body rounded p-4 p-md-5">
                    {
                        loading
                            ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                            : errorMsg
                                ? <div className="alert alert-warning">{errorMsg}</div>
                                : products.length === 0
                                    ? <div className="text-center py-5">
                                        <p className="text-muted">You have not added any products yet.</p>
                                        <Link to="/profile/add-product" className="btn text-white px-5" style={{ backgroundColor: "var(--pink-color)" }}>
                                            Add your first product
                                        </Link>
                                    </div>
                                    : <Row className="g-3 row-cols-1 row-cols-sm-2 row-cols-lg-3">
                                        {
                                            products.map((product) => (
                                                <Col key={product.id}>
                                                    <ProductCard product={product} />
                                                </Col>
                                            ))
                                        }
                                    </Row>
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
                </div>
            </Container>
        </ProfileLayout>
    )
}

export default MyProducts
