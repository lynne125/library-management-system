import { useEffect, useState } from "react";

function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, 500);

    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search books by title or author..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;