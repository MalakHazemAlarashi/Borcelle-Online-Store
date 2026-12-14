import { useState, useEffect } from "react"
import { Container, Row, Col } from "react-bootstrap"
import { Link } from "react-router"
import ProfileLayout from "../Layouts/ProfileLayout"
import ProductCard from "../components/ProductCard"
import Pagination from "../components/Pagination"
import { useAuth } from "../Contexts/AuthContext"
import { FavouriteService } from "../Services/Shopservice"
import { GuestFavourites } from "../Services/GuestFavourites"

const Favourites = () => {

    const { isLoggedIn } = useAuth()

    const [products, setProducts] = useState([])
    const [meta, setMeta] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [reloadCount, setReloadCount] = useState(0)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    useEffect(() => {
        const loadFavourites = async () => {
            if (!isLoggedIn) {
                setProducts(GuestFavourites.getAll().filter((product) => product))
                setMeta(null)
                setLoading(false)
                return
            }

            setLoading(true)
            setErrorMsg(null)

            try {
                const data = await FavouriteService.GetFavouritesService({ page: currentPage })
                setProducts(data.data.map((row) => row.product).filter((product) => product))
                setMeta(data.meta)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadFavourites()
        window.scrollTo(0, 0)
    }, [currentPage, reloadCount, isLoggedIn])

    const handleFavouriteChange = (productId, isFavourite) => {
        if (isFavourite) {
            return
        }

        const remaining = products.filter((product) => product.id !== productId)
        setProducts(remaining)

        if (remaining.length === 0 && isLoggedIn) {
            if (currentPage > 1) {
                setCurrentPage(currentPage - 1)
            } else {
                setReloadCount(reloadCount + 1)
            }
        }
    }

    return (
        <ProfileLayout>
            <Container className="mt-3 pb-5" style={{ backgroundColor: "var(--bs-body-bg)", borderRadius: "5px" }}>
                <div
                    style={{
                        height: "65px",
                        background: "linear-gradient(90deg, #f52f5b, #d99aa9)",
                        borderRadius: "5px",
                        marginLeft: "-12px",
                        marginRight: "-12px",
                    }}
                ></div>

                <div className="px-3 px-md-4 pt-4">
                    <h4 className="fw-bold mb-4">My Favourites</h4>

                    {
                        loading
                            ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                            : errorMsg
                                ? <p className="text-danger text-center py-5">{errorMsg}</p>
                                : products.length === 0
                                    ? <div className="text-center py-5">
                                        <p className="text-muted">You have no favourites yet.</p>
                                        <Link to="/shop" className="btn text-white px-5" style={{ backgroundColor: "var(--pink-color)" }}>
                                            Start shopping
                                        </Link>
                                    </div>
                                    : <Row className="g-3 row-cols-1 row-cols-sm-2 row-cols-lg-3">
                                        {
                                            products.map((product) => (
                                                <Col key={product.id}>
                                                    <ProductCard className="lovecard" product={product} onFavouriteChange={handleFavouriteChange} />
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

export default Favourites