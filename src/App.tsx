import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import ProtectedRoute from './routes/ProtectedRoute'
import Home from './pages/Home'
import Explore from './pages/Explore'
import BusinessDetails from './pages/BusinessDetails'
import Categories from './pages/Categories'
import About from './pages/About'
import Contact from './pages/Contact'
import Pricing from './pages/Pricing'
import Faq from './pages/Faq'
import GuideCustomCake from './pages/GuideCustomCake'
import GuideBridalMakeup from './pages/GuideBridalMakeup'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import Dashboard from './pages/Dashboard'
import CustomerOrders from './pages/customer/Orders'
import OwnerProducts from './pages/owner/Products'
import OwnerOrders from './pages/owner/Orders'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/business/:id" element={<BusinessDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/guides/custom-birthday-cake-multan" element={<GuideCustomCake />} />
        <Route path="/guides/bridal-makeup-at-home-multan" element={<GuideBridalMakeup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route element={<ProtectedRoute roles={['customer']} />}>
          <Route path="/customer/dashboard" element={<Dashboard />} />
          <Route path="/customer/orders" element={<CustomerOrders />} />
        </Route>
        <Route element={<ProtectedRoute roles={['owner']} />}>
          <Route path="/owner/dashboard" element={<Dashboard />} />
          <Route path="/owner/products" element={<OwnerProducts />} />
          <Route path="/owner/orders" element={<OwnerOrders />} />
        </Route>
        <Route element={<ProtectedRoute roles={['admin']} />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
