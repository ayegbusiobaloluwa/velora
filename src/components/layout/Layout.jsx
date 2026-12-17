import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <div key={location.pathname} className="page-content min-h-screen">
        {children}
      </div>
      <Footer />
    </>
  );
};

export default Layout;