/* Main App component with React Router setup - Handles routing for all pages */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { servicesList } from './data/servicesList';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Services from './pages/Services';
import WebDevelopment from './pages/WebDevelopment';
import AppDevelopment from './pages/AppDevelopment';
import EcommerceDevelopment from './pages/EcommerceDevelopment';
import IOSDevelopment from './pages/IOSDevelopment';
import DigitalReach from './pages/DigitalReach';
import SoftwareDataAI from './pages/SoftwareDataAI';
import AiServices from './pages/AiServices';
import BrandIdentityDesign from './pages/BrandIdentityDesign';
import CloudServices from './pages/CloudServices';
import StaffingSolutions from './pages/StaffingSolutions';
import UiuxDesign from './pages/UiuxDesign';
import SapConsulting from './pages/SapConsulting';
import IndustriesPage from './pages/IndustriesPage';
import SolutionsPage from './pages/SolutionsPage';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import About from './pages/About';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import CaseStudies from './pages/CaseStudies';
import CaseStudyDetail from './pages/CaseStudyDetail';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Investors from './pages/Investors';
import NotFound from './pages/NotFound';

import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import BlogAdmin from './pages/admin/BlogAdmin';
import BlogEditor from './pages/admin/BlogEditor';
import JobsAdmin from './pages/admin/JobsAdmin';
import JobEditor from './pages/admin/JobEditor';
import ServiceProjectsAdmin from './pages/admin/ServiceProjectsAdmin';
import ServiceProjectEditor from './pages/admin/ServiceProjectEditor';
import InquiriesAdmin from './pages/admin/InquiriesAdmin';
import ApplicationsAdmin from './pages/admin/ApplicationsAdmin';

function PublicLayout({ children }) {
  const { pathname } = useLocation();
  const servicePath = pathname.replace(/\/+$/, '').toLowerCase();
  const service = servicesList.find(({ slug }) => `/${slug}` === servicePath);
  const isSapPage = servicePath === '/sap-consulting';
  const pageClass = pathname === '/' ? 'Home' : (service || isSapPage) ? 'service-detail' : undefined;

  return (
    <div className="App">
      <a className="public-skip-link" href="#public-main">Skip to content</a>
      <Header />
      <main id="public-main" tabIndex={-1} className={pageClass} data-service={service?.slug}>{children}</main>
      <Footer showPhotoCredit={pathname === '/' || Boolean(service)} />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          {/* Admin routes - own layout, no public Header/Footer */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="blog" element={<BlogAdmin />} />
            <Route path="blog/new" element={<BlogEditor />} />
            <Route path="blog/:id/edit" element={<BlogEditor />} />
            <Route path="jobs" element={<JobsAdmin />} />
            <Route path="jobs/new" element={<JobEditor />} />
            <Route path="jobs/:id/edit" element={<JobEditor />} />
            <Route path="projects" element={<ServiceProjectsAdmin />} />
            <Route path="projects/new" element={<ServiceProjectEditor />} />
            <Route path="projects/:id/edit" element={<ServiceProjectEditor />} />
            <Route path="inquiries" element={<InquiriesAdmin />} />
            <Route path="applications" element={<ApplicationsAdmin />} />
          </Route>

          {/* Public site */}
          <Route
            path="/*"
            element={
              <PublicLayout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/product/:slug" element={<ProductDetail />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/web-development" element={<WebDevelopment />} />
                  <Route path="/app-development" element={<AppDevelopment />} />
                  <Route path="/ecommerce-development" element={<EcommerceDevelopment />} />
                  <Route path="/ios-development" element={<IOSDevelopment />} />
                  <Route path="/digital-reach" element={<DigitalReach />} />
                  <Route path="/software-data-ai" element={<SoftwareDataAI />} />
                  <Route path="/ai-services" element={<AiServices />} />
                  <Route path="/brand-identity-design" element={<BrandIdentityDesign />} />
                  <Route path="/cloud-services" element={<CloudServices />} />
                  <Route path="/staffing-solutions" element={<StaffingSolutions />} />
                  <Route path="/uiux-design" element={<UiuxDesign />} />
                  <Route path="/sap-consulting" element={<SapConsulting />} />
                  <Route path="/industries" element={<IndustriesPage />} />
                  <Route path="/solutions" element={<SolutionsPage />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/careers" element={<Careers />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/case-studies" element={<CaseStudies />} />
                  <Route path="/case-study/:id" element={<CaseStudyDetail />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:id" element={<BlogDetail />} />
                  <Route path="/investors" element={<Investors />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </PublicLayout>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
