import { useState } from "react";
import axios from "axios";

export default function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);

      window.location.href = "/home";
      
    } catch (err: any) {
      if (err.response?.data?.message || "Login gagal") {
        alert("Login Gagal")
      }
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(to right, #2563eb, #7c3aed)",
      }}
    >
    <div
      style={{
        width: 400,
        margin: "80px auto",
        padding: 30,
        borderRadius: 12,
        backgroundColor: "#ffffff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: 20,
          color: "#333",
        }}
      >
        Login
      </h2>

      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: 16 }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "-webkit-fill-available",
              padding: 12,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 14,
            }}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "-webkit-fill-available",
              padding: 12,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 14,
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: 12,
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 15,
            fontWeight: "bold",
          }}
        >
          Login
        </button>
      </form>

      {/* REGISTER SECTION */}
      <div
        style={{
          textAlign: "center",
        }}
      >
        <p style={{ fontWeight: "bolder" }}>
          Atau
        </p>

        <button
          onClick={() => (window.location.href = "/register")}
          style={{
            width: "100%",
            padding: 12,
            backgroundColor: "#16a34a",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: 15,
            fontWeight: "bold",
          }}
        >
          Register
        </button>
      </div>
    </div>
    </div>
  );
}