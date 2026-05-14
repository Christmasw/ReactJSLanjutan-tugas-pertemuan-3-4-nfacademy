import { useState } from "react";
import AuthorsPage from "./AuthorsPage";
import GenresPage from "./GenresPage";

export default function HomePage() {
  const [menu, setMenu] = useState<"authors" | "genres">("authors");

  const role = localStorage.getItem("role");

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    window.location.href = "/";
  }

  return (
    <div
      style={{
        padding: 30,
        fontFamily: "Arial",
        backgroundColor: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 30,
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>
            {role === "admin"
              ? "Admin Dashboard"
              : "User Dashboard"}
          </h1>

          <p style={{ color: "gray" }}>
            Login sebagai: <b>{role}</b>
          </p>
        </div>

        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {/* MENU */}
      <div style={{ marginBottom: 25 }}>
        <button
          onClick={() => setMenu("authors")}
          style={{
            padding: "10px 18px",
            borderRadius: 8,
            border: "none",
            backgroundColor:
              menu === "authors"
                ? "#2563eb"
                : "#dbeafe",
            color:
              menu === "authors"
                ? "white"
                : "#1e3a8a",
            cursor: "pointer",
          }}
        >
          Authors
        </button>

        <button
          onClick={() => setMenu("genres")}
          style={{
            padding: "10px 18px",
            borderRadius: 8,
            border: "none",
            marginLeft: 10,
            backgroundColor:
              menu === "genres"
                ? "#2563eb"
                : "#dbeafe",
            color:
              menu === "genres"
                ? "white"
                : "#1e3a8a",
            cursor: "pointer",
          }}
        >
          Genres
        </button>
      </div>

      {/* CONTENT */}
      {menu === "authors" ? (
        <AuthorsPage />
      ) : (
        <GenresPage />
      )}
    </div>
  );
}