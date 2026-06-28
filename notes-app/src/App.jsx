import { useState } from "react";
import "./index.css";

export default function App({ keycloak }) {

  const [notes, setNotes] = useState([]);
  const [newTitle, setNewTitle] = useState("");

  const loadNotes = async () => {

    const res = await fetch("/api/notes", {
      headers: {
        Authorization: `Bearer ${keycloak.token}`
      }
    });

    const data = await res.json();
    setNotes(data);
  };

  const addNote = async () => {

    if (!newTitle.trim()) return;

    const res = await fetch("/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${keycloak.token}`
      },
      body: JSON.stringify({ title: newTitle })
    });

    const createdNote = await res.json();
    setNotes([...notes, createdNote]);
    setNewTitle("");
  };

  return (
    <div className="container">

      <h1 className="title">
        📚 Student Notes Portal
      </h1>

      <button
        className="load-btn"
        onClick={() => keycloak.logout()}
      >
        Logout
      </button>

      <button
        className="load-btn"
        onClick={loadNotes}
      >
        Load Notes
      </button>

      <div className="form">
        <input
          type="text"
          placeholder="Enter a note..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button onClick={addNote}>
          Add Note
        </button>
      </div>

      <div className="notes-grid">
        {notes.map((note) => (
          <div key={note.id} className="note-card">
            <div className="note-id">Note #{note.id}</div>
            <div className="note-title">{note.title}</div>
          </div>
        ))}
      </div>

    </div>
  );
}