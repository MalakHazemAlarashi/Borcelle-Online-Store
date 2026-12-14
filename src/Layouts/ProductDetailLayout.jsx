import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
 import TopBar from "../components/TopBar"

const MainLayout = ({ children }) => {
    return (
        <>
            <Navbar />
            <TopBar />
            {children}
             <Footer />
        </>
    )
}

export default MainLayout