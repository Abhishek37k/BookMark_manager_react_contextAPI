import React, { useState, useContext } from "react";
import Modal from "./Modal";
import { BookmarkContext } from "../context/BookmarkContext";

const BookmarkItem = ({ bookmark }) => {
  const { deleteBookmark, editBookmark } = useContext(BookmarkContext);
  const [isEditing, setIsEditing] = useState(false);

  const styles = {
    container: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "12px 16px",
      margin: "10px 0",
      backgroundColor: "#f9f9f9",
      border: "1px solid #ddd",
      borderRadius: "8px",
      maxWidth: "600px",
      marginLeft: "auto",
      marginRight: "auto",
      boxShadow: "0 2px 5px rgba(0, 0, 0, 0.05)",
    },
    link: {
      color: "#0077cc",
      textDecoration: "none",
      fontSize: "16px",
      fontWeight: "500",
      flex: "1",
      marginRight: "10px",
    },
    button: {
      padding: "6px 12px",
      marginLeft: "8px",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "14px",
    },
    editButton: {
      backgroundColor: "#ffc107",
      color: "#fff",
    },
    deleteButton: {
      backgroundColor: "#dc3545",
      color: "#fff",
    },
  };

  return (
    <div style={styles.container}>
      <a href={bookmark.url} target="_blank" rel="noreferrer" style={styles.link}>
        {bookmark.title}
      </a>
      <button
        style={{ ...styles.button, ...styles.editButton }}
        onClick={() => setIsEditing(true)}
      >
        Edit
      </button>
      <button
        style={{ ...styles.button, ...styles.deleteButton }}
        onClick={() => deleteBookmark(bookmark._id)}
      >
        Delete
      </button>

      {isEditing && (
        <Modal
          onClose={() => setIsEditing(false)}
          onSubmit={(data) => editBookmark(bookmark._id, data)}
          initialData={bookmark}
        />
      )}
    </div>
  );
};

export default BookmarkItem;
