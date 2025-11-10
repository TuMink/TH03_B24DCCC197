import React, { createContext, useReducer, ReactNode } from "react";

export type Product = {
  id: number;
  ten: string;
  danhMuc: string;
  gia: number;
  soLuong: number;
  moTa: string;
};

type ProductState = {
  products: Product[];
};

type Action =
  | { type: "ADD"; payload: Product }
  | { type: "UPDATE"; payload: Product }
  | { type: "DELETE"; payload: number };

const initialProducts: Product[] = [
  { id: 1, ten: "Samsung Galaxy A35", danhMuc: "Điện tử", gia: 9000000, soLuong: 10, moTa: "Hàng Samsung, bao đẹp bao bền hẹ hẹ" },
  { id: 2, ten: "Áo Hoodie", danhMuc: "Quần áo", gia: 300000, soLuong: 50, moTa: "Áo hoodie - không cần ny ôm mùa đông vì đã có hoodie" },
  { id: 3, ten: "Bánh Mì Thịt Quay", danhMuc: "Đồ ăn", gia: 20000, soLuong: 100, moTa: "Bánh mì thịt quay cực giòn?" },
  { id: 4, ten: "Tai nghe cách âm Sony", danhMuc: "Điện tử", gia: 1200000, soLuong: 25, moTa: "Bạn dị ứng với tiếng ồn? Đã có sony lo" },
  { id: 5, ten: "Giày Nike Fake", danhMuc: "Quần áo", gia: 800000, soLuong: 30, moTa: "Hàng Fake nhìn như hàng Auth" },
  { id: 6, ten: "Tôi thấy hoa vàng trên cỏ xanh", danhMuc: "Sách", gia: 180000, soLuong: 20, moTa: "Sách rất hay của Nguyễn Nhật Ánh" },
  { id: 7, ten: "Cơm Gà Hội An", danhMuc: "Đồ ăn", gia: 50000, soLuong: 40, moTa: "Cơm gà Hội An very delicious" },
  { id: 8, ten: "Túi Xách Hàng Dỏm", danhMuc: "Khác", gia: 300000, soLuong: 15, moTa: "Bạn muốn túi sách thời trang nhưng không có tiền? Hãy mua túi sách dỏm" },
  { id: 9, ten: "Chuột Logitech", danhMuc: "Điện tử", gia: 30000, soLuong: 35, moTa: "Không cần dây" },
  { id: 10, ten: "Mặt nã dưỡng da", danhMuc: "Khác", gia: 200000, soLuong: 50, moTa: "Mặt nạ dưỡng da dùng để đắp vào ban đêm" },
];

const initialState: ProductState = {
  products: initialProducts,
};

const reducer = (state: ProductState, action: Action): ProductState => {
  if (action.type === "ADD") {
    const maxId = state.products.reduce(
      (max, p) => (p.id > max ? p.id : max),
      0
    );

    const newProduct = {
      ...action.payload,
      id: maxId + 1, 
    };

    return { ...state, products: [...state.products, newProduct] };
  } else if (action.type === "UPDATE") {
    const updated = state.products.map((p) => {
      if (p.id === action.payload.id) {
        return action.payload; 
      } else {
        return p;
      }
    });
    return { ...state, products: updated };
  } else if (action.type === "DELETE") {
    const filtered = state.products.filter((p) => p.id !== action.payload);
    return { ...state, products: filtered };
  } else {
    return state;
  }
}

export const ProductContext = createContext<{
  state: ProductState;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => {},
});

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};
