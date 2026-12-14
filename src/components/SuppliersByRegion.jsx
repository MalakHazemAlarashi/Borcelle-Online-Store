import { Row, Col, Container } from "react-bootstrap"

import AE from "../assets/AE@2x.png"
import AU from "../assets/AU@2x.png"
import US from "../assets/icon.png"
import RU from "../assets/RU@2x.png"
import IT from "../assets/IT@2x.png"
import DK from "../assets/DK@2x.png"
import FR from "../assets/FR@2x.png"
import CN from "../assets/CN@2x.png"
import GB from "../assets/GB@2x.png"
import { Link } from "react-router"


const suppliers = [
    {
        id: 1,
        flagImg: AE,
        country: "Arabic Emirates",
        domain: "shopname.ae"
    },
    {
        id: 2,
        flagImg: AU,
        country: "Australia",
        domain: "shopname.ae"
    },
    {
        id: 3,
        flagImg: US,
        country: "United States",
        domain: "shopname.ae"
    },
    {
        id: 4,
        flagImg: RU,
        country: "Russia",
        domain: "shopname.ru"
    },
    {
        id: 5,
        flagImg: IT,
        country: "Italy",
        domain: "shopname.it"
    },
    {
        id: 6,
        flagImg: DK,
        country: "Denmark",
        domain: "denmark.com.dk"
    },
    {
        id: 7,
        flagImg: FR,
        country: "France",
        domain: "shopname.com.fr"
    },
    {
        id: 8,
        flagImg: AE,
        country: "Arabic Emirates",
        domain: "shopname.ae"
    },
    {
        id: 9,
        flagImg: CN,
        country: "China",
        domain: "shopname.ae"
    },
    {
        id: 10,
        flagImg: GB,
        country: "Great Britain",
        domain: "shopname.co.uk"
    }
]


const SuppliersByRegion = () => {
    return (
        <Container className="my-4">

            <h5 className="fw-bold mb-3">
                Suppliers by region
            </h5>

            <Row className="g-3 row-cols-2 row-cols-sm-3 row-cols-lg-5">

                {suppliers.map((supplier) => (

                    <Col key={supplier.id}>
                        <Link
                            to="#"
                            className="d-flex align-items-center gap-2 text-decoration-none text-body"
                        >
                            <img
                                src={supplier.flagImg}
                                alt={supplier.country}
                                style={{
                                    width: "28px",
                                    height: "20px",
                                    objectFit: "cover"
                                }}
                            />

                            <div>
                                <p className="mb-0">
                                    {supplier.country}
                                </p>

                                <p className="text-muted small mb-0">
                                    {supplier.domain}
                                </p>
                            </div>
                        </Link>
                    </Col>

                ))}

            </Row>

        </Container>
    )
}

export default SuppliersByRegion