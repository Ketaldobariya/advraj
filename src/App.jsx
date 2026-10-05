import { useEffect } from "react";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import HomePage from "./pages/Home";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import AdminLayout from "./components/admin/AdminLayout";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminInquiries from "./pages/admin/AdminInquiries";
import AdminContactInfo from "./pages/admin/AdminContactInfo";
import AdminSettings from "./pages/admin/AdminSettings";
import ServiceDetail from "./pages/ServiceDetail";
import { LanguageProvider } from "./lib/language";

function ScrollToTop() {
  const location = useLocation();
  const preserveScroll = Boolean(location.hash || location.state?.scrollTo);

  useEffect(() => {
    if (preserveScroll) return;
    const frame = window.requestAnimationFrame(() => {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, preserveScroll]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="inquiries" element={<AdminInquiries />} />
            <Route path="contact-info" element={<AdminContactInfo />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>
        <Route element={<LanguageProvider><div className="app"><Navbar /><Outlet /><Footer /></div></LanguageProvider>}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:serviceSlug" element={<ServiceDetail />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;