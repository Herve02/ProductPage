import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductsPage from "./ProductsPage";
import ProductDetails from "./ProductDetails";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
