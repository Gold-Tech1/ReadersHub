import React from "react";
import "./bookpage.css";

const BookPage = ({ book }) => {
  if (!book) {
    return <div className="bookpage-empty">No book selected</div>;
  }

  return (
    <div className="bookpage-container">
      {/* Left Side: Cover Image */}
      <div className="bookpage-image">
        <img src={book.coverImage} alt={book.title} />
      </div>

      {/* Right Side: Book Details */}
      <div className="bookpage-details">
        <h1 className="bookpage-title">{book.title}</h1>
        <h3 className="bookpage-author">by {book.author}</h3>

        <div className="bookpage-meta">
          <p><strong>Published:</strong> {book.year || "Unknown"}</p>
          <p><strong>Genre:</strong> {book.genre || "N/A"}</p>
        </div>

        <div className="bookpage-description">
          <h4>About this book</h4>
          <p>{book.description}</p>
        </div>

        {/* Future buttons like Buy, Wishlist, etc. will go here */}
      </div>
    </div>
  );
};

export default BookPage;
