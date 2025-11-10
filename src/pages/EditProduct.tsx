import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import ProductForm from "../component_con/ProductForm";
import { ProductContext } from "../context/ProductContext";
import { Product } from "../context/ProductContext";
const EditProduct = () => {
  const { id } = useParams();
  const { state, dispatch } = useContext(ProductContext);

  const idNum = id ? Number(id) : NaN;
  let product: Product | null = null;

  for (let i = 0; i < state.products.length; i += 1) {
    const p = state.products[i];
    if (p.id === idNum) {
      product = p;
      break;
    }
  }

  if (!product) {
    return <div>Không tìm thấy sản phẩm để sửa.</div>;
  }

  function handleUpdate(updated: Product) {
    const toUpdate: Product = {
      ...updated,
      id: product!.id,
    };

    dispatch({ type: "UPDATE", payload: toUpdate });
  }

  return <ProductForm initial={product} onSubmit={handleUpdate} submitLabel="Cập nhật sản phẩm" />;
}
export default EditProduct;