import { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import Loader from "./components/Loader/Loader";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import BackToTop from "./components/BackToTop/BackToTop";
import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "react-hot-toast";
import { AdminAuthProvider } from "./admin/context/AdminAuthContext";
import { AdminDataProvider } from "./admin/context/AdminDataContext";
import { useLocation } from "react-router-dom";

function AppContent({ loading }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      <Loader loading={loading} />

      {!loading && (
        <>
          {!isAdminRoute ? <ScrollProgress /> : null}
          {!isAdminRoute ? <BackToTop /> : null}
          <AppRoutes />
        </>
      )}

      <Toaster position="top-right" toastOptions={{ duration: 3200 }} />
    </>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AdminAuthProvider>
      <AdminDataProvider>
        <BrowserRouter>
          <AppContent loading={loading} />
        </BrowserRouter>
      </AdminDataProvider>
    </AdminAuthProvider>
  );
}

export default App;