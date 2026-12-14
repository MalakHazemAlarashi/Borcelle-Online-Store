import { Row, Col, Container } from "react-bootstrap"
import { FiSearch, FiArchive, FiSend, FiShield } from "react-icons/fi"
import service1 from "../assets/Mask group (2).png"
import service2 from "../assets/Mask group (3).png"
import service3 from "../assets/Mask group (4).png"
import service4 from "../assets/Mask group (5).png"


const services = [
    {
        id: 1,
        image: service1,
        icon: <FiSearch />,
        title: "Source from Industry Hubs"
    },
    {
        id: 2,
        image: service2,
        icon: <FiArchive />,
        title: "Customize Your Products"
    },
    {
        id: 3,
        image: service3,
        icon: <FiSend />,
        title: "Fast, reliable shipping by ocean or air"
    },
    {
        id: 4,
        image: service4,
        icon: <FiShield />,
        title: "Product monitoring and inspection"
    },
]


const ExtraServices = () => {
    return (
        <Container className="my-4">
            <h5 className="fw-bold mb-3">Our extra services</h5>

            <Row className="g-3 row-cols-2 row-cols-md-4">
                {
                    services.map((service) => (
                        <Col key={service.id}>
                            <div className="border rounded overflow-hidden h-100 bg-body">

                                <div className="position-relative">
                                    {
                                        service.image
                                            ? <img src={service.image} alt={service.title} className="w-100" style={{ height: "140px", objectFit: "cover", display: "block" }} />
                                            : <div className="bg-secondary" style={{ height: "140px" }}></div>
                                    }

                                    <div
                                        className="  rounded-circle d-flex align-items-center justify-content-center position-absolute"
                                        style={{
                                            width: "44px",
                                            height: "44px",
                                            right: "12px",
                                            bottom: "-22px",
                                            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                                            color: "black",
                                            backgroundColor: " #D1E7FF",
                                        }}
                                    >
                                        {service.icon}
                                    </div>
                                </div>

                                <div className="p-3 pt-4">
                                    <p className="mb-0 fw-semibold">{service.title}</p>
                                </div>

                            </div>
                        </Col>
                    ))
                }
            </Row>
        </Container>
    )
}

export default ExtraServices