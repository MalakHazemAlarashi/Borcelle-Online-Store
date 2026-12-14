import { Row, Col, Container } from "react-bootstrap"
import { Link } from "react-router"
import { FiArrowRight } from "react-icons/fi"
import ProductHoverButtons from "./Producthoverbuttons"

const CategoryPromo = ({ title, bgImage, bgColor, items }) => {
    return (
        <Container>

            
            <div className="d-lg-none bg-body border rounded p-3 my-3 ">
                <h6 className="fw-bold mb-3">{title}</h6>

                <div className="d-flex gap-3 overflow-auto pb-2">
                    {
                        items.map((item, index) => (
                            <Link
                                key={item.id + "-" + index}
                                to={`/product/${item.id}`}
                                className="flex-shrink-0 text-center text-decoration-none text-body"
                                style={{ width: "110px" }}
                            >
                                {
                                    item.image
                                        ? <img src={item.image} alt={item.name} style={{ width: "90px", height: "90px", objectFit: "contain" }} />
                                        : <div className="bg-body-tertiary rounded mx-auto" style={{ width: "90px", height: "90px" }}></div>
                                }
                                <p className="small mb-0 mt-2">{item.name}</p>
                                <p className="text-muted small mb-0">From USD {item.price}</p>
                            </Link>
                        ))
                    }
                </div>

                <Link to="/shop" className="d-inline-flex align-items-center gap-1 mt-2 text-decoration-none" style={{ color: "var(--pink-color)" }}>
                    Source now <FiArrowRight />
                </Link>
            </div>

            
            <Row className="d-none d-lg-flex g-0 border rounded overflow-hidden my-3 bg-body">
                <Col
                    lg={3}
                    className="d-flex flex-column justify-content-center text-dark p-4"
                    style={{
                        backgroundImage: bgImage ? `url(${bgImage})` : "none",
                        backgroundColor: bgColor,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                >
                    <h5 className="fw-bold">{title}</h5>
                    <button className="btn btn-light mt-2" style={{ width: "50%", minWidth: "110px" }}>
                        Source now
                    </button>
                </Col>

                <Col lg={9}>
                    <Row className="g-0">
                        {
                            items.map((item, index) => (
                                <Col
                                    md={3}
                                    key={item.id + "-" + index}
                                    className="border p-0 hover-card"
                                >
                                    <Link
                                        to={`/product/${item.id}`}
                                        className="d-flex justify-content-between align-items-center gap-2 text-decoration-none text-body p-3 h-100"
                                    >
                                        <div>
                                            <p className="mb-1">{item.name}</p>
                                            <p className="text-muted small mb-0">From</p>
                                            <p className="text-muted small">USD {item.price}</p>
                                        </div>
                                        {
                                            item.image
                                                ? <img src={item.image} alt={item.name} style={{ width: "50px", height: "50px", objectFit: "contain" }} />
                                                : <div className="bg-body-tertiary rounded" style={{ width: "50px", height: "50px" }}></div>
                                        }
                                    </Link>

                                    <ProductHoverButtons product={item} small />
                                </Col>
                            ))
                        }
                    </Row>
                </Col>
            </Row>
        </Container>
    )
}

export default CategoryPromo
