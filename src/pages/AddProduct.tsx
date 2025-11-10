

import React, { useContext } from "react";
import ProductForm from "../component_con/ProductForm";
import { ProductContext, Product } from "../context/ProductContext";

const AddProduct = () => {

  const { dispatch } = useContext(ProductContext);


  function handleAdd(product: Product) {
    dispatch({ type: "ADD", payload: product });
  }

  return (
    <ProductForm
      initial={null}
      onSubmit={handleAdd}
      submitLabel="Thêm sản phẩm"
    />
  );
}
export default AddProduct;