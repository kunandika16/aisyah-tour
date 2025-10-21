import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import LoadingSpinner from "./components/LoadingSpinner";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Packages from "./components/Packages";
import Facilities from "./components/Facilities";
import Steps from "./components/Steps";
import Schedule from "./components/Schedule";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import WhatsAppFloatButton from "./components/WhatsAppFloatButton";
import ScrollToTop from "./components/ScrollToTop";
import "./App.css";
import Testimonials from "./components/Testimonials";

// Lazy load pages for better performance
const Services = lazy(() => import("./pages/Services"));
const GalleryPage = lazy(() => import("./pages/Gallery"));
const ContactPage = lazy(() => import("./pages/Contact"));
const FacilitiesPage = lazy(() => import("./pages/Facilities"));
const BlogPage = lazy(() => import("./pages/Blog"));
const BlogDetailPage = lazy(() => import("./pages/BlogDetail"));

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="App">
          <ScrollToTop />
          <Navbar />
          <Suspense
            fallback={<LoadingSpinner size="lg" text="Memuat halaman..." />}
          >
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <Packages />
                    <Facilities />
                    <Steps />
                    <Schedule />
                    <Testimonials />
                    <Gallery />
                    <FAQ />
                    <Contact />
                    <CTASection />
                  </>
                }
              />
              <Route path="/layanan" element={<Services />} />
              <Route path="/galeri" element={<GalleryPage />} />
              <Route path="/kontak" element={<ContactPage />} />
              <Route path="/fasilitas" element={<FacilitiesPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
            </Routes>
          </Suspense>
          <Footer />
          <WhatsAppFloatButton />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
