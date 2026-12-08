import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import TopBar from "./components/TopBar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Article from "./pages/Article";
import Contact from "./pages/Contact";
import Events from "./pages/Events";
import CaseStudies from "./pages/CaseStudies";
import FAQ from "./pages/FAQ";
import Resources from "./pages/Resources";
import ResourceDetail from "./pages/ResourceDetail";
import Solutions from "./pages/Solutions";
import Newsletters from "./pages/Newsletters";
import NewsletterDetail from "./pages/NewsletterDetail";
import LegalCompliance from "./pages/LegalCompliance";

import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function PublicLayout() {
  return (
    <>
      <TopBar />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/solution" element={<Solutions />} />
        <Route path="/solutions/*" element={<Solutions />} />
        <Route path="/article/:slug" element={<Article />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/case-studies/*" element={<CaseStudies />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/resources/*" element={<Resources />} />
        <Route path="/resources/view/:id" element={<ResourceDetail />} />
        <Route path="/resource/:id" element={<ResourceDetail />} />
        <Route path="/newsletters" element={<Newsletters />} />
        <Route path="/newsletter" element={<Newsletters />} />
        <Route path="/newsletter/:slug" element={<NewsletterDetail />} />
        <Route path="/newsletters/:slug" element={<NewsletterDetail />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/faqs" element={<FAQ />} />
        <Route path="/events" element={<Events />} />
        <Route path="/event" element={<Events />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/privacy-policy" element={<LegalCompliance docKey="privacy" />} />
        <Route path="/terms-and-conditions" element={<LegalCompliance docKey="terms" />} />
        <Route path="/terms-of-service" element={<LegalCompliance docKey="terms" />} />
        <Route path="/terms" element={<LegalCompliance docKey="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/resources"
          element={
            <ProtectedRoute>
              <Dashboard initialSection="Resources" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/latest-popular"
          element={
            <ProtectedRoute>
              <Dashboard initialSection="Latest & Popular" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/case-studies"
          element={
            <ProtectedRoute>
              <Dashboard initialSection="Case Studies" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/newsletters"
          element={
            <ProtectedRoute>
              <Dashboard initialSection="Newsletters" />
            </ProtectedRoute>
          }
        />
        <Route path="/*" element={<PublicLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
