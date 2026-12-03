function SearchBar({
    value,
    onChange,
    placeholder = 'Buscar notas...'
}) {
    return (
        <div className="search-box">
            <span>⌕</span>
            <input
                type="search"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
            />
        </div>
    );
}

export default SearchBar;