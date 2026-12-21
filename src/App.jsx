import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AuthProvider } from './context/AuthContext';
import { StoreProvider } from './context/StoreContext';
import { ThemeProvider } from './context/ThemeContext';

// Layout
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AnnouncementBar from './components/layout/AnnouncementBar';
import MobileBottomNav from './components/layout/MobileBottomNav';
import CartDrawer from './components/layout/CartDrawer';
import WhatsAppFloat from './components/layout/WhatsAppFloat';
import ScrollToTop from './components/layout/ScrollToTop';
import ScrollToTopOnNav from './components/layout/ScrollToTopOnNav';
import OfflineModal from './components/ui/OfflineModal';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import CategoryPage from './pages/CategoryPage';
import CollectionPage from './pages/CollectionPage';
import SearchResults from './pages/SearchResults';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import TrackOrder from './pages/TrackOrder';
import Wishlist from './pages/Wishlist';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Account from './pages/Account';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import FAQ from './pages/FAQ';
import PolicyPage from './pages/PolicyPage';
import CustomPage from './pages/CustomPage';
import PaymentPage from './pages/PaymentPage';

// Super Admin
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import OrderManager from './pages/admin/OrderManager';
import ProductManager from './pages/admin/ProductManager';
import CategoryManager from './pages/admin/CategoryManager';
import BannerManager from './pages/admin/BannerManager';
import CouponManager from './pages/admin/CouponManager';
import PageManager from './pages/admin/PageManager';
import FaqManager from './pages/admin/FaqManager';
import InboxManager from './pages/admin/InboxManager';
import CustomerManager from './pages/admin/CustomerManager';
import StoreSettings from './pages/admin/StoreSettings';
import LogoBranding from './pages/admin/LogoBranding';
import PaymentManager from './pages/admin/PaymentManager';

function StorefrontLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
      <CartDrawer />
      <WhatsAppFloat />
      <ScrollToTop />
      <div className="mobile-nav-spacer md:hidden" />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <StoreProvider>
          <CartProvider>
            <WishlistProvider>
              <Router>
                <OfflineModal />
                <ScrollToTopOnNav />
                <Routes>
                  {/* Storefront Routes */}
                  <Route element={<StorefrontLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/category/:slug" element={<CategoryPage />} />
                    <Route path="/collection/:slug" element={<CollectionPage />} />
                    <Route path="/search" element={<SearchResults />} />
                    <Route path="/product/:slug" element={<ProductDetail />} />
                    <Route path="/my-cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/order-confirmation" element={<OrderConfirmation />} />
                    <Route path="/track-order" element={<TrackOrder />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signup" element={<SignUp />} />
                    <Route path="/account" element={<Account />} />
                    <Route path="/about-us" element={<AboutUs />} />
                    <Route path="/contact-us" element={<ContactUs />} />
                    <Route path="/faqs" element={<FAQ />} />
                    <Route path="/privacy-policy" element={<PolicyPage type="privacy" />} />
                    <Route path="/return-policy" element={<PolicyPage type="return" />} />
                    <Route path="/terms-conditions" element={<PolicyPage type="terms" />} />
                    <Route path="/shipping-policy" element={<PolicyPage type="shipping" />} />
                    <Route path="/payment" element={<PaymentPage />} />
                    <Route path="/page/:slug" element={<CustomPage />} />
                  </Route>

                  {/* Super Admin Routes */}
                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="orders" element={<OrderManager />} />
                    <Route path="products" element={<ProductManager />} />
                    <Route path="categories" element={<CategoryManager />} />
                    <Route path="banners" element={<BannerManager />} />
                    <Route path="logo" element={<LogoBranding />} />
                    <Route path="coupons" element={<CouponManager />} />
                    <Route path="pages" element={<PageManager />} />
                    <Route path="faqs" element={<FaqManager />} />
                    <Route path="inbox" element={<InboxManager />} />
                    <Route path="customers" element={<CustomerManager />} />
                    <Route path="payment" element={<PaymentManager />} />
                    <Route path="settings" element={<StoreSettings />} />
                  </Route>
                </Routes>
              </Router>
            </WishlistProvider>
          </CartProvider>
        </StoreProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
