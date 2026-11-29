import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBook() {
      try {
        const response = await axios.get(
          `${API_URL}/books/${id}`
        );

        setBook(response.data);
      } catch (error) {
        setError("Book not found.");
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <Link to="/">
        Back to Catalog
      </Link>

      <h1>{book.title}</h1>

      <p>
        <strong>Author:</strong>{" "}
        {book.author}
      </p>

      <p>
        <strong>Description:</strong>{" "}
        {book.description}
      </p>

      <p>
        <strong>Book ID:</strong>{" "}
        {book.id}
      </p>
    </div>
  );
}

export default BookDetail;