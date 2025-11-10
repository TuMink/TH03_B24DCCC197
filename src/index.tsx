// file: index.tsx (CODE CHUẨN - Sửa lại file này)

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

// 1. Import 2 thứ còn thiếu
import { BrowserRouter } from "react-router-dom";
import { ProductProvider } from "./context/ProductContext";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

// 2. Sửa lại hàm render()
root.render(
  <React.StrictMode>
    {/* 3. Bọc BrowserRouter ngoài cùng */}
    <BrowserRouter>
      {/* 4. Bọc ProductProvider bên trong */}
      <ProductProvider>
        <App />
      </ProductProvider>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();