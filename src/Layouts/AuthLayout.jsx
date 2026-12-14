import { Container, Row, Col } from "react-bootstrap"
import B from '../assets/B.png';
import BG from '../assets/BG.png';
 
const AuthLayout = ({ children }) => {
    return (
        
        <Container fluid className="p-0">
            <Row className="min-vh-100 g-0">
                <Col md={6} className="login d-flex flex-column align-items-center justify-content-center text-white text-center" style={{ backgroundImage: `url(${BG})` }}>
                    <img src={B} alt="Logo" className="img-fluid" />
                    <h2 className="text-white text-center">Let's get started</h2>
                    <p className="text-white text-center w-75 fs-5">
                        Where opportunities meet simplicity! Whether you're here to fill
                        out your cart or to check irresistible offers.
                    </p>
                </Col>

                <Col md={6} className="d-flex flex-column justify-content-center align-items-center">
                    
                        {children}
                     
                </Col>
            </Row>
        </Container>
    )
}
export default AuthLayout