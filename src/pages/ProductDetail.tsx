import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext, Product } from "../context/ProductContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { state } = useContext(ProductContext);
  const navigate = useNavigate();

  let idNum: number;
  if (id) {
    idNum = Number(id);
  } else {
    idNum = NaN;
  }

  let product: Product | null = null;
  for (let i = 0; i < state.products.length; i++) {
    const p = state.products[i];
    if (p.id === idNum) {
      product = p;
      break;
    }
  }

  if (!product) {
    return (
      <div>
        Không tìm thấy sản phẩm.
        <button
          onClick={() => navigate("/")}
        >
          Quay lại trang chủ
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>{product.ten}</h2>

      <div>
        <strong>Danh mục:</strong> {product.danhMuc}
      </div>
      <div>
        <strong>Giá:</strong> {product.gia.toLocaleString()} VNĐ
      </div>
      <div>
        <strong>Số lượng:</strong> {product.soLuong}
      </div>
      <div>
        <strong>Mô tả:</strong> {product.moTa}
      </div>

      <div>
        <button
          onClick={() => navigate(`/edit/${product!.id}`)}
        >
          Chỉnh sửa
        </button>
        <button
          onClick={() => navigate(-1)}
        >
          Quay lại
        </button>
      </div>
    </div>
  );
}
export default ProductDetail;