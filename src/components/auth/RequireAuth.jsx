import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

const RequireAuth = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#faf9f6] px-6 pt-24 dark:bg-[#11100f]">
        <p className="text-sm text-gray-600 dark:text-gray-300" role="status">
          Loading your account...
        </p>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
};

export default RequireAuth;
