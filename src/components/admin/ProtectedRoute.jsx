import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getSession, isCurrentUserAdmin } from "../../services/supabase/auth";

const ProtectedRoute = () => {
  const location = useLocation();
  const [state, setState] = useState({ loading: true, allowed: false });

  useEffect(() => {
    let mounted = true;

    const checkAccess = async () => {
      const { data, error } = await getSession();
      if (error || !data?.session) {
        if (mounted) setState({ loading: false, allowed: false });
        return;
      }
      const { isAdmin } = await isCurrentUserAdmin();
      if (mounted) setState({ loading: false, allowed: isAdmin });
    };

    checkAccess();
    return () => { mounted = false; };
  }, [location.pathname]);

  if (state.loading) return <div className="admin-loading-screen">Checking secure session...</div>;
  if (!state.allowed) return <Navigate to="/admin/login" replace state={{ from: location }} />;
  return <Outlet />;
};

export default ProtectedRoute;