import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL =
  import.meta.env.VITE_API_URL;

function LoginPage() {
  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  async function handleSubmit(
    e
  ) {
    e.preventDefault();

    try {
      const response =
        await axios.post(
          `${API_URL}/auth/login`,
          {
            email,
            password,
          }
        );

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      navigate("/");
    } catch {
      alert(
        "Login failed"
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
    >
      <h1>Login</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(
            e.target.value
          )
        }
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
      />

      <br />
      <br />

      <button type="submit">
        Login
      </button>
    </form>
  );
}

export default LoginPage;