import React from "react";
import { BookmarkProvider } from "./context/BookmarkContext";
import BookmarkList from "./components/BookmarkList";
import "./styles.css";

const App = () => {
  return (
    <BookmarkProvider>
      <div className="App">
        <BookmarkList />
      </div>
    </BookmarkProvider>
  );
};

export default App;
