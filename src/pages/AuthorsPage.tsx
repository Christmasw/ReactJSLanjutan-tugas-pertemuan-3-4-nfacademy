import { useEffect, useState } from "react";
import axios from "axios";

interface Author {
  id: number;
  name: string;
  bio: string;
  photo?: string;
}

const API_URL = "http://127.0.0.1:8000/api/authors";

export default function AuthorsPage() {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const isAdmin = role === "admin";

  async function fetchAuthors() {
    try {
      const response = await axios.get(API_URL);

      setAuthors(
        Array.isArray(response.data)
          ? response.data
          : response.data.data || []
      );
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchAuthors();
  }, []);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const payload = {
      name,
      bio,
    };

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      };

      if (editId !== null) {
        await axios.put(
          `${API_URL}/${editId}`,
          payload,
          config
        );
      } else {
        await axios.post(API_URL, payload, config);
      }

      setName("");
      setBio("");
      setEditId(null);

      fetchAuthors();
    } catch (error) {
      console.error(error);
    }
  }

  function handleEdit(author: Author) {
    setName(author.name);
    setBio(author.bio);
    setEditId(author.id);
  }

  async function handleDelete(id: number) {
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      });

      fetchAuthors();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1
        style={{
          marginBottom: 20,
          color: "#111827",
        }}
      >
        Authors
      </h1>

      {isAdmin && (
        <form
          onSubmit={handleSubmit}
          style={{
            background: "#fff",
            padding: 20,
            borderRadius: 12,
            marginBottom: 30,
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <input
              type="text"
              placeholder="Author name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              style={inputStyle}
            />

            <button style={buttonStyle}>
              {editId ? "Update" : "Tambah"}
            </button>
          </div>
        </form>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        {authors.map((author) => (
          <div
            key={author.id}
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: 20,
              boxShadow:
                "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: "#2563eb",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: "bold",
                marginBottom: 15,
              }}
            >
              {author.name.charAt(0)}
            </div>

            <h3 style={{ marginBottom: 10 }}>
              {author.name}
            </h3>

            <p style={{ color: "#6b7280" }}>
              {author.bio}
            </p>

            {isAdmin && (
              <div
                style={{
                  marginTop: 20,
                  display: "flex",
                  gap: 10,
                }}
              >
                <button
                  onClick={() => handleEdit(author)}
                  style={editButton}
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(author.id)
                  }
                  style={deleteButton}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  flex: 1,
  padding: 12,
  borderRadius: 8,
  border: "1px solid #d1d5db",
  minWidth: 200,
};

const buttonStyle: React.CSSProperties = {
  padding: "12px 20px",
  border: "none",
  borderRadius: 8,
  background: "#2563eb",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};

const editButton: React.CSSProperties = {
  flex: 1,
  padding: 10,
  border: "none",
  borderRadius: 8,
  background: "#f59e0b",
  color: "white",
  cursor: "pointer",
};

const deleteButton: React.CSSProperties = {
  flex: 1,
  padding: 10,
  border: "none",
  borderRadius: 8,
  background: "#dc2626",
  color: "white",
  cursor: "pointer",
};