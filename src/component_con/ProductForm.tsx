import React, { useState, useEffect } from "react";
import { Product } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";

type Props = {
  initial?: Product | null;
  onSubmit: (product: Product) => void;
  submitLabel: string;
};

const ProductForm = ({ initial, onSubmit, submitLabel }: Props) => {
  const navigate = useNavigate();

  const [ten, setTen] = useState(initial ? initial.ten : "");
  const [danhMuc, setDanhMuc] = useState(initial ? initial.danhMuc : "");
  const [gia, setGia] = useState(initial ? String(initial.gia) : "");
  const [soLuong, setSoLuong] = useState(initial ? String(initial.soLuong) : "");
  const [moTa, setMoTa] = useState(initial ? initial.moTa : "");

  const [errors, setErrors] = useState<{
    ten?: string;
    danhMuc?: string;
    gia?: string;
    soLuong?: string;
  }>({});

  useEffect(() => {
    if (initial) {
      setTen(initial.ten);
      setDanhMuc(initial.danhMuc);
      setGia(String(initial.gia));
      setSoLuong(String(initial.soLuong));
      setMoTa(initial.moTa);
    }
  }, [initial]);

  const validate = (): boolean => {
    const e: { ten?: string; danhMuc?: string; gia?: string; soLuong?: string } = {};

    if (!ten || ten.trim().length === 0) {
      e.ten = "Tên sản phẩm bắt buộc";
    } else if (ten.trim().length < 3) {
      e.ten = "Tên phải có tối thiểu 3 ký tự";
    }

    if (!danhMuc || danhMuc.trim().length === 0) {
      e.danhMuc = "Chọn danh mục";
    }

    const parsedGia = Number(gia);
    if (gia === "") {
      e.gia = "Giá bắt buộc";
    } else if (isNaN(parsedGia)) {
      e.gia = "Giá phải là số";
    } else if (parsedGia <= 0) {
      e.gia = "Giá phải lớn hơn 0";
    }

    const parsedSoLuong = Number(soLuong);
    if (soLuong === "") {
      e.soLuong = "Số lượng bắt buộc";
    } else if (!Number.isInteger(parsedSoLuong)) {
      e.soLuong = "Số lượng phải là số nguyên";
    } else if (parsedSoLuong < 0) {
      e.soLuong = "Số lượng phải >= 0";
    }

    setErrors(e);

    if (Object.keys(e).length === 0) {
      return true;
    } else {
      return false;
    }
  }

  function handleSubmit(eEvt: React.FormEvent) {
    eEvt.preventDefault();

    const ok = validate();
    if (!ok) {
      return;
    }

    const product: Product = {
      id: initial ? initial.id : -1,
      ten: ten.trim(),
      danhMuc: danhMuc,
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa: moTa.trim(),
    };

    onSubmit(product);
    navigate("/");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{submitLabel}</h2>

      <label>
        <div>Tên sản phẩm</div>
        <input
          value={ten}
          onChange={(e) => setTen(e.target.value)}
          placeholder="Ví dụ: iPhone 15 Pro"
        />
        {errors.ten && <div>{errors.ten}</div>}
      </label>

      <label>
        <div>Danh mục</div>
        <select value={danhMuc} onChange={(e) => setDanhMuc(e.target.value)}>
          <option value="">-- Chọn danh mục --</option>
          <option value="Điện tử">Điện tử</option>
          <option value="Quần áo">Quần áo</option>
          <option value="Đồ ăn">Đồ ăn</option>
          <option value="Sách">Sách</option>
          <option value="Khác">Khác</option>
        </select>
        {errors.danhMuc && <div>{errors.danhMuc}</div>}
      </label>

      <div>
        <label>
          <div>Giá (VNĐ)</div>
          <input
            value={gia}
            onChange={(e) => setGia(e.target.value)}
            type="number"

          />
          {errors.gia && <div>{errors.gia}</div>}
        </label>

        <label>
          <div>Số lượng</div>
          <input
            value={soLuong}
            onChange={(e) => setSoLuong(e.target.value)}
            type="number"
            placeholder="10"
          />
          {errors.soLuong && <div>{errors.soLuong}</div>}
        </label>
      </div>

      <label>
        <div >Mô tả</div>
        <textarea value={moTa} onChange={(e) => setMoTa(e.target.value)} className="w-full border px-3 py-2 rounded" rows={4} />
      </label>

      <div>
        <button type="submit">
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={() => {
            navigate(-1);
          }}
        >
          Hủy
        </button>
      </div>
    </form>
  );
}
export default ProductForm;