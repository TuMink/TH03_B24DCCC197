const Searchingbar= ({ value, onChange }: { value: string; onChange: (val: string) => void }) => {
  return (
    <input
      type="text"
      placeholder="Tìm sản phẩm..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
export default Searchingbar;