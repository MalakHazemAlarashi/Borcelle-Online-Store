import { useState, useEffect } from "react"
import { Row, Col, Container } from "react-bootstrap"
import { Link } from "react-router"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"
import ProductHoverButtons from "./Producthoverbuttons"


const fakeDiscounts = ["-25%", "-15%", "-40%", "-25%", "-25%"]

const DealsAndOffers = ({ products }) => {

    const [timeLeft, setTimeLeft] = useState({ days: 4, hours: 13, minutes: 34, seconds: 56 })

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                let { days, hours, minutes, seconds } = prev

                if (seconds > 0) {
                    seconds--
                } else if (minutes > 0) {
                    minutes--
                    seconds = 59
                } else if (hours > 0) {
                    hours--
                    minutes = 59
                    seconds = 59
                } else if (days > 0) {
                    days--
                    hours = 23
                    minutes = 59
                    seconds = 59
                }

                return { days, hours, minutes, seconds }
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    return (
        <Container className="border rounded p-3 p-md-4 my-4 bg-body">
            <Row className="align-items-center g-3">
                <Col xs={12} md={3} lg={2}>
                    
                    <div className="d-flex d-md-block justify-content-between align-items-center">
                        <div>
                            <h5 className="mb-1">Deals and offers</h5>
                            <p className="text-muted small mb-md-3">Hygiene equipments</p>
                        </div>

                        <div className="d-flex gap-2">
                            
                            <div className="timer-box d-none d-md-block">
                                <div>{String(timeLeft.days).padStart(2, "0")}</div>
                                <div className="small">Days</div>
                            </div>
                            <div className="timer-box">
                                <div>{String(timeLeft.hours).padStart(2, "0")}</div>
                                <div className="small">Hour</div>
                            </div>
                            <div className="timer-box">
                                <div>{String(timeLeft.minutes).padStart(2, "0")}</div>
                                <div className="small">Min</div>
                            </div>
                            <div className="timer-box">
                                <div>{String(timeLeft.seconds).padStart(2, "0")}</div>
                                <div className="small">Sec</div>
                            </div>
                        </div>
                    </div>
                </Col>

                
                <Col xs={12} md={9} lg={10} style={{ minWidth: 0 }}>
                    <Swiper
                        modules={[Autoplay]}
                        loop={products.length > 5}
                        spaceBetween={12}
                        autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }}
                        breakpoints={{
                            0: { slidesPerView: 2.5 },
                            576: { slidesPerView: 3 },
                            992: { slidesPerView: 4 },
                            1200: { slidesPerView: 5 },
                        }}
                    >
                        {
                            products.map((deal, index) => (
                                <SwiperSlide key={deal.id + "-" + index} style={{ height: "auto" }}>
                                    <div className="hover-card text-center h-100 p-2 rounded">
                                        <Link to={`/product/${deal.id}`} className="text-decoration-none text-body">
                                            {
                                                deal.image
                                                    ? <img src={deal.image} alt={deal.name} className="mw-100" style={{ height: "100px", objectFit: "contain" }} />
                                                    : <div className="bg-body-tertiary rounded" style={{ height: "100px" }}></div>
                                            }
                                            <p className="mt-2 mb-1">{deal.name}</p>
                                            <span className="badge rounded-pill" style={{ backgroundColor: "#FDE2E2", color: "var(--pink-color)" }}>
                                                {fakeDiscounts[index % fakeDiscounts.length]}
                                            </span>
                                        </Link>

                                        <ProductHoverButtons product={deal} />
                                    </div>
                                </SwiperSlide>
                            ))
                        }
                    </Swiper>
                </Col>
            </Row>
        </Container>
    )
}

export default DealsAndOffers
