import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

export default function App() {
  return (
      <div>
        <header>
          <h1>
            <Link to="/">Quản Lý Sản Phẩm</Link>
          </h1>
          <nav>
            <Link
              to="/add"
            >
              + Thêm sản phẩm
            </Link>
          </nav>
        </header>

        <main className="p-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/edit/:id" element={<EditProduct />} />
          </Routes>
        </main>
      </div>
  );
}
