import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "./BookCard";

const API_URL = import.meta.env.VITE_API_URL;

function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);

        const response = await axios.get(
          `${API_URL}/books`,
          {
            params: {
              genreId,
              search,
            },
          }
        );

        setBooks(response.data);
        setError("");
      } catch (err) {
        setError("Failed to load books.");
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, [genreId, search]);

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (books.length === 0) {
    return <p>No books found.</p>;
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
        />
      ))}
    </div>
  );
}

export default BookGrid;