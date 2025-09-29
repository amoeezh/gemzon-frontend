import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import LandingPage from "./Pages/LandingPage";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";
import Dashboard from "./Pages/Dashboard";
import SellerDetails from "./Pages/SellerDetails";
import OTPVerification from "./Pages/OTPVerification";
import About from "./Pages/About";
import Categories from "./Pages/Categories";
import ContactUs from "./Pages/ContactUs";
import MyAccount from "./Pages/MyAccount";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import Products from "./Pages/Products";
import RefundPolicy from "./Pages/RefundPolicy";
import ShippingPolicy from "./Pages/ShippingPolicy";
import TermsOfService from "./Pages/TermsOfService";
import ProductDetails from "./Pages/ProductDetails";
import InputProductDetails from "./Pages/PublishProduct/ProductDetails";
import SellerUploadImages from "./Pages/PublishProduct/PageUploadImage";
import PageCertificateUpload from "./Pages/PublishProduct/PageCertificateUpload";
import ShippingInfo from "./Pages/ShippingInfo";
import Cart from "./Pages/Cart";
import CustomAuthorizationStatus from "./Pages/CustomPortal/CustomAuthorizationStatus";
import CustomNewRegistration from "./Pages/CustomPortal/CustomNewRegistration";
import PaymentInfo from "./Pages/PaymentInfo";
import OrderPlaced from "./Pages/OrderPlaced";
import LandinPage from "./Pages/SellerDashboard.jsx/LandinPage";
import NavBar from "./Pages/SellerDashboard.jsx/NavBar";
import SideBar from "./Pages/SellerDashboard.jsx/SideBar";
import SellerProducts from "./Pages/SellerDashboard.jsx/SellerProducts";
import CheckOwnerShipModal from "./components/CheckOwnerShipModal";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sellerDetails" element={<SellerDetails />} />
          <Route path="/registration" element={<Registration />} />
          <Route
            path="/CheckOwnerShipModal"
            element={<CheckOwnerShipModal />}
          />

          <Route path="/optverification" element={<OTPVerification />} />
          <Route path="/About" element={<About />} />
          <Route path="/Categories" element={<Categories />} />
          <Route path="/ContactUs" element={<ContactUs />} />
          <Route path="/MyAccount" element={<MyAccount />} />
          <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
          <Route path="/Products" element={<Products />} />
          <Route path="/RefundPolicy" element={<RefundPolicy />} />
          <Route path="/ShippingPolicy" element={<ShippingPolicy />} />
          <Route path="/TermsOfService" element={<TermsOfService />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/productDetails" element={<ProductDetails />} />
          <Route path="/ShippingInfo" element={<ShippingInfo />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/PaymentInfo" element={<PaymentInfo />} />
          <Route path="/orderPlaced" element={<OrderPlaced />} />
          <Route path="/SellerUploadImages" element={<SellerUploadImages />} />

          <Route
            path="/PageCertificateUpload"
            element={<PageCertificateUpload />}
          />

          <Route
            path="/InputProductDetails"
            element={<InputProductDetails />}
          />
          <Route
            path="/CustomAuthorizationStatus"
            element={<CustomAuthorizationStatus />}
          />
          <Route
            path="/CustomNewRegistration"
            element={<CustomNewRegistration />}
          />
          <Route path="/SellerLandingPage" element={<LandinPage />} />
          <Route path="/SideBar" element={<SideBar />} />
          <Route path="/SellerProducts" element={<SellerProducts />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
