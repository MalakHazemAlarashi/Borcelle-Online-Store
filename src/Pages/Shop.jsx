import { useState, useEffect } from "react"
import { useSearchParams } from "react-router"
import { Container, Row, Col } from "react-bootstrap"
import { useTranslation } from "react-i18next"
import MainHomeLayout from "../Layouts/MainHomeLayout"
import FilterSidebar from "../components/FilterSidebar"
import Toolbar from "../components/Toolbar"
import ProductCard from "../components/ProductCard"
import Pagination from "../components/Pagination"
import { ShopService } from "../Services/Shopservice"


const sortMap = {
    sort_featured: { order_by: "", order: "" },
    sort_price_low: { order_by: "price", order: "asc" },
    sort_price_high: { order_by: "price", order: "desc" },
}

const Shop = () => {
    const { t } = useTranslation()
    const [searchParams] = useSearchParams()
    const search = searchParams.get("search") || ""

    const [filters, setFilters] = useState({
        category: "",
        brands: [],
        features: [],
        condition: "condition_any",
        ratings: [],
        priceFrom: "",
        maxPrice: 1200,
        verifiedOnly: false,
    })

    
    const [price, setPrice] = useState({ from: "", to: "" })

    const [sortOrder, setSortOrder] = useState("sort_featured")
    const [viewMode, setViewMode] = useState("grid")
    const [currentPage, setCurrentPage] = useState(1)

    const [categories, setCategories] = useState([])
    const [products, setProducts] = useState([])
    const [meta, setMeta] = useState(null)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    
    const handleFilterChange = (newFilters) => {
        setFilters(newFilters)
        setCurrentPage(1)
    }

    const handleSortChange = (value) => {
        setSortOrder(value)
        setCurrentPage(1)
    }

    useEffect(() => {
        setCurrentPage(1)
    }, [search])

    useEffect(() => {
        const timer = setTimeout(() => {
            setPrice({
                from: filters.priceFrom,
                
                to: filters.maxPrice < 1200 ? filters.maxPrice : ""
            })
        }, 500)

        return () => clearTimeout(timer)
    }, [filters.priceFrom, filters.maxPrice])

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true)
            setErrorMsg(null)

            const sort = sortMap[sortOrder] || sortMap.sort_featured

            try {
                const data = await ShopService.GetProductsService({
                    page: currentPage,
                    category_id: filters.category ? filters.category.id : "",
                    price_from: price.from,
                    price_to: price.to,
                    order_by: sort.order_by,
                    order: sort.order,
                    search: search,
                })
                setProducts(data.data)
                setMeta(data.meta)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [currentPage, filters.category, price.from, price.to, sortOrder, search])

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await ShopService.GetCategoriesService()
                setCategories(data.data)
            } catch (err) {
                console.log("could not load categories:", err.message)
            }
        }

        loadCategories()
    }, [])

    return (
        <MainHomeLayout>
            <Container className="my-4">
                <div className="text-muted small mb-3">
                    {t("home")} &gt; {t("breadcrumb_clothings")} &gt; {t("breadcrumb_mens")} &gt; {t("breadcrumb_summer")}
                </div>

                <Row>
                    <Col md={3}>
                        <FilterSidebar filters={filters} onFilterChange={handleFilterChange} categories={categories} />
                    </Col>

                    <Col md={9}>
                        <Toolbar
                            itemCount={meta ? meta.total : 0}
                            categoryName={filters.category ? filters.category.name : t("all_products")}
                            filters={filters}
                            onFilterChange={handleFilterChange}
                            sortOrder={sortOrder}
                            onSortChange={handleSortChange}
                            viewMode={viewMode}
                            onViewModeChange={setViewMode}
                        />

                        {
                            errorMsg
                                ? <div className="alert alert-warning">{errorMsg}</div>
                                : <></>
                        }

                        {
                            loading
                                ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                                : <Row className={viewMode === "grid" ? "g-3" : ""}>
                                    {products.map((product) => (
                                        <Col key={product.id} xs={12} sm={viewMode === "grid" ? 6 : 12} lg={viewMode === "grid" ? 4 : 12}>
                                            <ProductCard product={product} layout={viewMode} />
                                        </Col>
                                    ))}
                                </Row>
                        }

                        {
                            !loading && !errorMsg && products.length === 0
                                ? <div className="text-center text-muted py-5">No products found</div>
                                : <></>
                        }

                        {
                            meta
                                ? <Pagination
                                    currentPage={currentPage}
                                    lastPage={meta.last_page}
                                    onPageChange={setCurrentPage}
                                />
                                : <></>
                        }
                    </Col>
                </Row>
            </Container>
        </MainHomeLayout>
    )
}

export default Shop
