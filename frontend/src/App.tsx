import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/layout/ScrollToTop';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import ServiceDetails from '@/pages/ServiceDetails';
import Properties from '@/pages/Properties';
import PropertyDetails from '@/pages/PropertyDetails';
import PropertyManagement from '@/pages/PropertyManagement';
import Investors from '@/pages/Investors';
import Blog from '@/pages/Blog';
import BlogPostDetails from '@/pages/BlogPostDetails';
import Contact from '@/pages/Contact';
import Calculators from '@/pages/Calculators';
import PortalLogin from '@/pages/PortalLogin';
import Register from '@/pages/Register';
import PortalDashboard from '@/pages/PortalDashboard';
import AdminDashboard from '@/pages/AdminDashboard';
import Profile from '@/pages/Profile';
import EmployeeDashboard from '@/pages/EmployeeDashboard';

function App() {
  const { pathname } = useLocation();
  const isPortal = pathname.startsWith('/portal') || pathname === '/register';

  return (
    <>
      <ScrollToTop />
      {!isPortal && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetails />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />
        <Route path="/property-management" element={<PropertyManagement />} />
        <Route path="/investors" element={<Investors />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPostDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/calculators" element={<Calculators />} />
        <Route path="/portal" element={<PortalLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/portal/dashboard" element={<PortalDashboard />} />
        <Route path="/portal/employee" element={<EmployeeDashboard />} />
        <Route path="/portal/admin" element={<AdminDashboard />} />
      </Routes>
      {!isPortal && <Footer />}
    </>
  );
}

export default App;
