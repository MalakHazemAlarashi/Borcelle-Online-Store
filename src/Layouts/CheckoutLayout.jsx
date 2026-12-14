import Navbar from "../components/Navbar"
import TopBar from "../components/TopBar"
const CheckoutLayout = ({children}) => {
  return (
      <>
          <Navbar />
          <TopBar />
          {children}
          
      </>
  )
}

export default CheckoutLayout