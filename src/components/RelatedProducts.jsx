import { useState, useEffect } from "react"
import { Row, Col } from "react-bootstrap"
import { ShopService } from "../Services/Shopservice"
import ProductCard from "./ProductCard"

const RelatedProducts = ({ categoryId, currentId }) => {
    const [products, setProducts] = useState([])

    
    useEffect(() => {
        const loadRelated = async () => {
            try {
                const data = await ShopService.GetProductsService({ category_id: categoryId })

                const related = data.data
                    .filter((item) => item.category && item.category.id === categoryId)
                    .filter((item) => item.id !== currentId)
                    .slice(0, 6)

                setProducts(related)
            } catch {
                
                setProducts([])
            }
        }

        loadRelated()
    }, [categoryId, currentId])

    
    if (products.length === 0) {
        return <></>
    }

    return (
        <div className="border rounded bg-body mt-4 p-3 p-md-4">
            <h5 className="fw-semibold mb-3">Related products</h5>

            <Row className="g-3">
                {products.map((item) => (
                    <Col key={item.id} xs={6} md={4} lg={3}>
                        <ProductCard product={item} />
                    </Col>
                ))}
            </Row>
        </div>
    )
}

export default RelatedProducts
