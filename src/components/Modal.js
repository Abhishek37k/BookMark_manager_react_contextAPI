import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";

const Modal = ({ onClose, onSubmit, initialData }) => {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setUrl(initialData.url);
    } else {
      setTitle("");
      setUrl("");
    }
  }, [initialData]);

  const handleSubmit = () => {
    if (!title.trim() || !url.trim()) return;
    onSubmit({ title, url });
    onClose();
  };

  const styles = {
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
    },
    modal: {
      backgroundColor: "#fff",
      padding: "24px 20px",
      borderRadius: "10px",
      width: "90%",
      maxWidth: "400px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
      fontFamily: "'Segoe UI', sans-serif",
    },
    heading: {
      fontSize: "22px",
      fontWeight: "600",
      marginBottom: "16px",
      textAlign: "center",
      color: "#333",
    },
    input: {
      width: "90%",
      padding: "10px 12px",
      marginBottom: "12px",
      borderRadius: "6px",
      border: "1px solid #ccc",
      fontSize: "14px",
      outline: "none",
    },
    buttonGroup: {
      display: "flex",
      justifyContent: "flex-end",
      gap: "10px",
      marginTop: "16px",
    },
    button: {
      padding: "8px 16px",
      fontSize: "14px",
      borderRadius: "6px",
      border: "none",
      cursor: "pointer",
      transition: "background-color 0.3s",
    },
    saveButton: {
      backgroundColor: "#28a745",
      color: "#fff",
    },
    closeButton: {
      backgroundColor: "#6c757d",
      color: "#fff",
    },
  };

  return ReactDOM.createPortal(
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2 style={styles.heading}>{initialData ? "Edit" : "Add"} Bookmark</h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <input
          type="url"
          placeholder="Website URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={styles.input}
        />
        <div style={styles.buttonGroup}>
          <button
            onClick={handleSubmit}
            style={{ ...styles.button, ...styles.saveButton }}
          >
            Save
          </button>
          <button
            onClick={onClose}
            style={{ ...styles.button, ...styles.closeButton }}
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.getElementById("modal-root") // Portal mount target
  );
};

export default Modal;
