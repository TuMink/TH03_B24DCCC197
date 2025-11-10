import { Product } from "../context/ProductContext";
import { Link } from "react-router-dom";

const ProductCard = ({product,onDelete,}: {product: Product;onDelete: (id: number) => void;}) => {
  return (
    <div>
      <div>
        <h3>{product.ten}</h3>
        <p>{product.danhMuc}</p>
        <p>
          {product.gia.toLocaleString()} đ
        </p>
        <p>SL: {product.soLuong}</p>
      </div>
      <div>
        <Link to={`/products/${product.id}`}>
          Chi tiết
        </Link>
        <Link to={`/edit/${product.id}`}>
          Sửa
        </Link>
        <button
          onClick={() => onDelete(product.id)}
        >
          Xóa
        </button>
      </div>
    </div>
  );
}
export default ProductCard;