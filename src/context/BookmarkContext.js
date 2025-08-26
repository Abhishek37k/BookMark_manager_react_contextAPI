import React, { createContext, useEffect, useState } from "react";

export const BookmarkContext = createContext();

const API_URL = "https://crudcrud.com/api/9034972c23604008af1858a13c97c595/bookmarks"; 

export const BookmarkProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);

  // Get all bookmarks on load
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setBookmarks(data))
      .catch(err => console.error("Error fetching bookmarks:", err));
  }, []);

  const addBookmark = async (bookmark) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookmark),
    });
    const newBookmark = await res.json();
    setBookmarks(prev => [...prev, newBookmark]);
  };

  const deleteBookmark = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    setBookmarks(prev => prev.filter(b => b._id !== id));
  };

  const editBookmark = async (id, updatedBookmark) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedBookmark),
    });

    setBookmarks(prev =>
      prev.map(b => (b._id === id ? { ...updatedBookmark, _id: id } : b))
    );
  };

  return (
    <BookmarkContext.Provider value={{
      bookmarks,
      addBookmark,
      deleteBookmark,
      editBookmark
    }}>
      {children}
    </BookmarkContext.Provider>
  );
};
