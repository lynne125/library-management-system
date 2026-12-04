import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

function Navbar() {
  const { state } = useReadingList();

  return (
    <nav>
      <Link to="/">Home</Link>
      {" | "}
      <Link to="/login">
        Login
      </Link>
      {" | "}
      <Link to="/register">
        Register
      </Link>
      {" | "}
      <Link to="/book-space">
        Space Booking
      </Link>

      <span
        style={{
          marginLeft: "20px",
        }}
      >
        Reading List:
        {" "}
        {state.length}
      </span>
    </nav>
  );
}

export default Navbar;