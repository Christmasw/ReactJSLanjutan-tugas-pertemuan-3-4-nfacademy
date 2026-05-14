import { useState } from "react";
import axios from "axios";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleRegister(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setMessage("");

    if (!name || !email || !username || !password) {
      setSuccess(false);
      setMessage("Semua field wajib diisi");
      return;
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/register",
        {
          name,
          email,
          username,
          password,
        }
      );

      setSuccess(true);
      setMessage("Registrasi berhasil");

      setName("");
      setEmail("");
      setUsername("");
      setPassword("");

      setTimeout(() => {
        window.location.href = "/";
      }, 1500);

    } catch (error: any) {
      setSuccess(false);

      setMessage(
        error.response?.data?.message ||
          "Registrasi gagal"
      );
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
          width: "100%",
          maxWidth: 420,
          backgroundColor: "white",
          padding: 35,
          borderRadius: 16,
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: 40,
            color: "#111827",
          }}
        >
          Create Account
        </h1>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Nama lengkap"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: 14,
              border: "none",
              borderRadius: 10,
              backgroundColor: "#2563eb",
              color: "white",
              fontSize: 16,
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: 10,
            }}
          >
            Register
          </button>
        </form>

        {message && (
          <div
            style={{
              marginTop: 20,
              padding: 12,
              borderRadius: 8,
              backgroundColor: success
                ? "#dcfce7"
                : "#fee2e2",
              color: success
                ? "#166534"
                : "#991b1b",
              textAlign: "center",
            }}
          >
            {message}
          </div>
        )}

        <div
          style={{
            marginTop: 25,
            textAlign: "center",
          }}
        >
          <span style={{ color: "#6b7280" }}>
            Sudah punya akun?
          </span>

          <button
            onClick={() => (window.location.href = "/")}
            style={{
              background: "none",
              border: "none",
              color: "#2563eb",
              marginLeft: 5,
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: 14,
  marginBottom: 16,
  borderRadius: 10,
  border: "1px solid #d1d5db",
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
};