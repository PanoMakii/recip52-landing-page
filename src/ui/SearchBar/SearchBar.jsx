import "./SearchBar.css";
import { Search } from "lucide-react";

function SearchBar() {
return (
    <form className="search-bar">

    <Search className="search-icon" size={20} />

    <input
        type="text"
        placeholder="Search recipes, ingredients or cuisines..."
    />

    <button type="submit">
        Search
    </button>

    </form>
);
}

export default SearchBar;