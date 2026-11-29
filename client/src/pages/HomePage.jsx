import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import BookGrid from "../components/BookGrid";

const API_URL = import.meta.env.VITE_API_URL;

function HomePage() {
  const [search, setSearch] = useState("");
  const [genreId, setGenreId] = useState("");
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await axios.get(
          `${API_URL}/genres`
        );

        setGenres(response.data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchGenres();
  }, []);

  return (
    <div>
      <h1>Library Catalog</h1>

      <SearchBar onSearch={setSearch} />

      <select
        value={genreId}
        onChange={(e) =>
          setGenreId(e.target.value)
        }
      >
        <option value="">
          All Genres
        </option>

        {genres.map((genre) => (
          <option
            key={genre.id}
            value={genre.id}
          >
            {genre.name}
          </option>
        ))}
      </select>

      <BookGrid
        genreId={genreId}
        search={search}
      />
    </div>
  );
}

export default HomePage;