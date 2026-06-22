export default function FilterBar({ 
  categories, 
  inputCategory, 
  onCategoryChange 
}) {
  return (
    <select 
      className="form-select form-select-lg"
      style={{ maxWidth: '180px' }}
      value={inputCategory}
      onChange={onCategoryChange}
    >
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat === 'All' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
        </option>
      ))}
    </select>
  );
}
