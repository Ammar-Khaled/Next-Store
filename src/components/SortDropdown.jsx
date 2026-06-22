export default function SortDropdown({ inputSort, onSortChange }) {
  return (
    <select 
      className="form-select form-select-lg"
      style={{ maxWidth: '180px' }}
      value={inputSort}
      onChange={onSortChange}
    >
      <option value="default">Sort By</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="rating">Rating</option>
    </select>
  );
}
