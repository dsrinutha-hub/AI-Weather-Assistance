import { Search } from "lucide-react";

function SearchBar({ city, setCity, searchWeather }) {

    return (

        <form
            className="search-box"
            onSubmit={(e) => {
                e.preventDefault();
                searchWeather();
            }}
        >

            <Search size={20} />

            <input
                type="text"
                placeholder="Search city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            <button type="submit">
                Search
            </button>

        </form>
    );
}

export default SearchBar;