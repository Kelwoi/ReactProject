const SearchBar = ({ value, onChange }) => (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Пошук фільмів..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
  
  export default SearchBar;
  