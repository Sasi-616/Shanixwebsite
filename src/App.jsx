import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TeamPage from './pages/TeamPage';
import TeamMemberPage from './pages/TeamMemberPage';
import CareersPage from './pages/CareersPage';
import ServicesPage from './pages/ServicesPage';
import ProductsPage from './pages/ProductsPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PortfolioPage from './pages/PortfolioPage';
import IndustriesPage from './pages/IndustriesPage';
import TestimonialsPage from './pages/TestimonialsPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />

          <Route path="/about" element={<AboutPage />} />
          <Route path="/about.html" element={<Navigate to="/about" replace />} />

          <Route path="/team" element={<TeamPage />} />
          <Route path="/team/:slug" element={<TeamMemberPage />} />
          <Route path="/team.html" element={<Navigate to="/team" replace />} />

          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers.html" element={<Navigate to="/careers" replace />} />

          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services.html" element={<Navigate to="/services" replace />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />

          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products.html" element={<Navigate to="/products" replace />} />

          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio.html" element={<Navigate to="/portfolio" replace />} />

          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries.html" element={<Navigate to="/industries" replace />} />

          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/testimonials.html" element={<Navigate to="/testimonials" replace />} />

          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog.html" element={<Navigate to="/blog" replace />} />

          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact.html" element={<Navigate to="/contact" replace />} />

          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/privacy-policy.html" element={<Navigate to="/privacy-policy" replace />} />

          <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
          <Route path="/terms-and-conditions.html" element={<Navigate to="/terms-and-conditions" replace />} />

          <Route path="/refund-policy" element={<LegalPage type="refund" />} />
          <Route path="/refund-policy.html" element={<Navigate to="/refund-policy" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
