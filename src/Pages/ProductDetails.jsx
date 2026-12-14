import { useState, useEffect } from "react"
import { useParams, Link } from "react-router"
import { Container, Row, Col, Breadcrumb, Button } from "react-bootstrap"
import { FiMinus, FiPlus } from "react-icons/fi"
import { useTranslation } from "react-i18next"
import ProductDetailLayout from "../Layouts/ProductDetailLayout"
import { ShopService } from "../Services/Shopservice"
import { useCart } from "../Contexts/CartContext"
import ProductGallery from "../components/ProductGallery"
import RelatedProducts from "../components/RelatedProducts"
import SupplierCard from "../components/SupplierCard"
import DiscountBanner from "../components/DiscountBanner"
import ProductTabs from "../components/ProductTabs"
import YouMayLike from "../components/YouMayLike"

const ProductDetails = () => {
    const { t } = useTranslation()

    
    const { pID } = useParams()

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [errorMsg, setErrorMsg] = useState(null)

    const { cartItems, addToCart, openCart } = useCart()

    const [quantity, setQuantity] = useState(1)
    const [adding, setAdding] = useState(false)
    
    const [cartMessage, setCartMessage] = useState(null)

    
    useEffect(() => {
        const loadProduct = async () => {
            setLoading(true)
            setErrorMsg(null)
            setQuantity(1)
            setCartMessage(null)

            try {
                const data = await ShopService.GetProductDetailsService(pID)
                setProduct(data.data)
            } catch (err) {
                setErrorMsg(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadProduct()
    }, [pID])

    
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [pID])


    const handleAddToCart = async () => {
        setAdding(true)
        setCartMessage(null)

        
        
        const inCart = cartItems.find((item) => item.product && item.product.id === product.id)
        const newQuantity = inCart ? inCart.quantity + quantity : quantity

        try {
            await addToCart(product, newQuantity)
            
            openCart()
            setCartMessage({ type: "success", text: t("added_to_cart") })
        } catch (err) {
            setCartMessage({ type: "danger", text: err.message })
        } finally {
            setAdding(false)
        }
    }

    const images = product ? [product.image, product.design, ...product.images].filter(Boolean) : []

    return (
        <ProductDetailLayout>
            <Container className="my-4">
                {
                    errorMsg
                        ? <div className="alert alert-warning">{errorMsg}</div>
                        : <></>
                }

                {
                    loading
                        ? <div className="text-center py-5"><span className="spinner-border" style={{ color: "var(--pink-color)" }}></span></div>
                        : <></>
                }


                {
                    product
                        ? <Breadcrumb className="product-breadcrumb small">
                            <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>{t("home")}</Breadcrumb.Item>
                            <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/shop" }}>{t("shop")}</Breadcrumb.Item>
                            {
                                product.category
                                    ? <Breadcrumb.Item linkAs="span">{product.category.name}</Breadcrumb.Item>
                                    : <></>
                            }
                            <Breadcrumb.Item active>{product.name}</Breadcrumb.Item>
                        </Breadcrumb>
                        : <></>
                }


                {
                    product
                        ? <div className="border rounded bg-body p-3 p-md-4">
                            <Row className="g-4">
                                <Col md={6} lg={4}>
                                    <ProductGallery key={product.id} images={images} name={product.name} />
                                </Col>

                                <Col md={6} lg={5}>
                                    <h4 className="fw-semibold">{product.name}</h4>

                                    <div className="bg-warning-subtle rounded p-3 my-3">
                                        <span className="fs-4 fw-bold" style={{ color: "var(--pink-color)" }}>${product.price}</span>
                                    </div>

                                    <div className="d-flex py-2 border-top">
                                        <div className="text-muted" style={{ width: "120px", flexShrink: 0 }}>{t("sku")}</div>
                                        <div>{product.sku}</div>
                                    </div>

                                    <div className="d-flex py-2 border-top">
                                        <div className="text-muted" style={{ width: "120px", flexShrink: 0 }}>{t("category_label")}</div>
                                        <div>{product.category ? product.category.name : ""}</div>
                                    </div>

                                    {
                                        product.colors.length > 0
                                            ? <div className="d-flex py-2 border-top">
                                                <div className="text-muted" style={{ width: "120px", flexShrink: 0 }}>{t("color_label")}</div>
                                                <div className="d-flex flex-wrap gap-3">
                                                    {product.colors.map((color) => (
                                                        <div key={color.id} className="d-flex align-items-center gap-2">
                                                            <span
                                                                className="border rounded-circle d-inline-block"
                                                                style={{ width: "18px", height: "18px", backgroundColor: color.hex }}
                                                            ></span>
                                                            {color.name}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            : <></>
                                    }

                                    <div className="mt-4">
                                        <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2">
                                            <div className="d-flex align-items-center justify-content-between border rounded bg-body" style={{ width: "fit-content" }}>
                                                <Button variant="light" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                                                    <FiMinus />
                                                </Button>
                                                <span className="px-3 fw-medium">{quantity}</span>
                                                <Button variant="light" onClick={() => setQuantity(quantity + 1)}>
                                                    <FiPlus />
                                                </Button>
                                            </div>

                                            <Button variant="danger" size="lg" className="px-5" disabled={adding} onClick={handleAddToCart}>
                                                {adding ? t("adding") : t("add_to_cart")}
                                            </Button>
                                        </div>

                                        {
                                            cartMessage
                                                ? <div className={"small mt-2 text-" + cartMessage.type}>{cartMessage.text}</div>
                                                : <></>
                                        }
                                    </div>
                                </Col>
                                <Col md={12} lg={3}>
                                    <SupplierCard />
                                </Col>
                            </Row>
                        </div>
                        : <></>
                }

                {
                    product
                        ? <Row className="g-4 mt-0">
                            <Col lg={9}>
                                <ProductTabs description={product.description} />
                            </Col>

                            <Col lg={3}>
                                <YouMayLike categoryId={product.category ? product.category.id : null} currentId={product.id} />
                            </Col>
                        </Row>
                        : <></>
                }

                {
                    product && product.category
                        ? <RelatedProducts categoryId={product.category.id} currentId={product.id} />
                        : <></>
                }

            </Container>
            <DiscountBanner />
        </ProductDetailLayout>
    )
}

export default ProductDetails
