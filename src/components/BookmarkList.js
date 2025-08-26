import React, { useContext, useState } from "react";
import { BookmarkContext } from "../context/BookmarkContext";
import Modal from "./Modal";
import BookmarkItem from "./BookmarkItem";

const BookmarkList = () => {
  const { bookmarks, addBookmark } = useContext(BookmarkContext);
  const [showModal, setShowModal] = useState(false);

  const styles = {
    container: {
      maxWidth: "600px",
      margin: "40px auto",
      padding: "20px",
      backgroundColor: "#ffffff",
      borderRadius: "8px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      fontFamily: "'Segoe UI', sans-serif",
    },
    heading: {
      fontSize: "28px",
      textAlign: "center",
      marginBottom: "24px",
      color: "#333",
    },
    addButton: {
      display: "block",
      margin: "0 auto 20px auto",
      padding: "10px 20px",
      fontSize: "16px",
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      transition: "background-color 0.3s",
    },
    list: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>My Bookmarks</h1>
      <button
        style={styles.addButton}
        onClick={() => setShowModal(true)}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
      >
        + Add Bookmark
      </button>

      {showModal && (
        <Modal
          onClose={() => setShowModal(false)}
          onSubmit={addBookmark}
        />
      )}

      <div style={styles.list}>
        {bookmarks.map((b) => (
          <BookmarkItem key={b._id} bookmark={b} />
        ))}
      </div>
    </div>
  );
};

export default BookmarkList;
