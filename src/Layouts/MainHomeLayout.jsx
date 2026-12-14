import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import SubNews from "../components/SubNews"
import TopBar from "../components/TopBar"

const MainLayout = ({ children }) => {
    return (
        <>
            <Navbar />
            <TopBar />
            {children}
            <SubNews />
            <Footer />
        </>
    )
}

export default MainLayout