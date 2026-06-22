export default function SearchBar({ value, onChange }) {
  return (
    <div className="position-relative" style={{ maxWidth: '300px', flexGrow: 1 }}>
      <input 
        type="text" 
        className="form-control form-control-lg" 
        placeholder="Search products..." 
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
