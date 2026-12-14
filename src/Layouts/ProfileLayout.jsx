import Navbar from "../components/Navbar"


const ProfileLayout = ({ children }) => {
  return (<>
    <Navbar />
    <div>
      {children}
    </div>

  </>
  )
}

export default ProfileLayout