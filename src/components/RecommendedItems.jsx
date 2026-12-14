import { Row, Col, Container } from "react-bootstrap"
import { Link } from "react-router"
import ProductHoverButtons from "./Producthoverbuttons"

const RecommendedItems = ({ products }) => {
    return (
        <Container className="my-4">
            <h5 className="fw-bold mb-3">Recommended items</h5>

            <Row className="g-3 row-cols-2 row-cols-md-3 row-cols-lg-5">
                {
                    products.map((item, index) => (
                        <Col key={item.id + "-" + index}>
                            <div className="hover-card border rounded p-3 h-100 bg-body">
                                <Link to={`/product/${item.id}`} className="text-decoration-none text-body">
                                    {
                                        item.image
                                            ? <img src={item.image} alt={item.name} className="w-100 rounded mb-3" style={{ height: "150px", objectFit: "contain" }} />
                                            : <div className="bg-body-tertiary rounded mb-3" style={{ height: "150px" }}></div>
                                    }
                                    <p className="fw-bold mb-1">${item.price}</p>
                                    <p className="text-muted small mb-0">{item.name}</p>
                                </Link>

                                <ProductHoverButtons product={item} />
                            </div>
                        </Col>
                    ))
                }
            </Row>
        </Container>
    )
}

export default RecommendedItems