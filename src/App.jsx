import { Routes, Route } from 'react-router'
import Login from './Pages/Auth/Login'
import Verify from './Pages/Auth/Verify'
import FillInfo from './Pages/Auth/FillInfo'
import HomePage from './Pages/HomePage'
import ProfileSettings from './Pages/ProfileSettings'
import TermsAndCondition from './Pages/TermsAndCondition'
import ContactUs from './Pages/ContactUs'
import Shop from './Pages/Shop'
import Checkout from './Pages/Checkout'
import ProductDetails from './Pages/ProductDetails'
import Cart from './Pages/Cart'
import Orders from './Pages/Orders'
import Favourites from './Pages/Favourites'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import EditProfile from './Pages/EditProfile'
import AddProduct from './Pages/AddProduct'
import MyProducts from './Pages/MyProducts'
import Addresses from './Pages/Addresses'
import AdminLogin from './Pages/Dashboard/Adminlogin'
import Overview from './Pages/Dashboard/Overview'
import DashProducts from './Pages/Dashboard/DashProducts'
import DashCategories from './Pages/Dashboard/DashCategories'
import DashCities from './Pages/Dashboard/DashCities'
import DashMunicipals from './Pages/Dashboard/Dashmunicipals'
import DashOrders from './Pages/Dashboard/DashOrders'
import DashBrands from './Pages/Dashboard/DashBrands'
import AdminRoute from './components/AdminRoute'
import ProtectedRoute from './components/ProtectedRoute'
import DashSetting from './Pages/Dashboard/DashSetting'
import DashTerms from './Pages/Dashboard/DashTerms'

import "./App.css"

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/verify" element={<Verify />} />
      <Route path="/fill-info" element={<FillInfo />} />

      <Route path="/terms" element={<TermsAndCondition />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/shop" element={<Shop />} />

      <Route path="/product/:pID" element={<ProductDetails />} />

      <Route path="/cart" element={<Cart />} />

      <Route path="/favourites" element={<Favourites />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<ProfileSettings />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route path="/profile/add-product" element={<AddProduct />} />
        <Route path="/profile/my-products" element={<MyProducts />} />
        <Route path="/profile/addresses" element={<Addresses />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/checkout" element={<Checkout />} />
      </Route>

      <Route path="/dashboard/login" element={<AdminLogin />} />

      <Route element={<AdminRoute />}>
        <Route path="/dashboard" element={<Overview />} />
        <Route path="/dashboard/products" element={<DashProducts />} />
        <Route path="/dashboard/categories" element={<DashCategories />} />
        <Route path="/dashboard/cities" element={<DashCities />} />
        <Route path="/dashboard/brands" element={<DashBrands />} />
        <Route path="/dashboard/municipals" element={<DashMunicipals />} />
        <Route path="/dashboard/orders" element={<DashOrders />} />

         <Route path="/dashboard/privacy" element={<DashSetting settingKey="privacy_policy" title="Privacy Policy" />} />
        <Route path="/dashboard/terms" element={<DashTerms />} />

      </Route>

    </Routes>
  )
}

export default App