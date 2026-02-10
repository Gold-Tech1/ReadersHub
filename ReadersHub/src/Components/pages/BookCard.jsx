import React from "react";
import { Link } from "react-router-dom";
import "./bookcard.css";

const BookCard = ({ id, coverUrl, title, author, description, userImage, username }) => {
  // Fallback images
  const defaultCover = "/placeholder-book.jpg";
  const defaultUser = "/placeholder-user.jpg";

  // Shorten description
  const shortDescription =
    description && description.length > 100
      ? description.slice(0, 100) + "..."
      : description;

  return (
    <Link to={`/books/${id}`} className="book-card-link">
      <div className="book-card">
        {/* Book Cover */}
        <img
          src={coverUrl || defaultCover}
          alt={title}
          className="book-cover"
        />

        {/* Book Details */}
        <div className="book-details">
          <h4 className="book-title">{title}</h4>
          <p className="book-author">By {author}</p>
          <p className="book-description">{shortDescription}</p>
        </div>

        {/* User Info */}
        <div className="user-details">
          <img
            src={userImage || defaultUser}
            alt={username || "Unknown User"}
            className="user-avatar"
          />
          <span className="username">{username || "Unknown User"}</span>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
