import React from "react";
import "./bookpost.css";

const BookPost = ({ title, author, coverImage, description, userImage, username }) => {
  return (
    <div className="book-post">
      <div className="post-header">
        <img src={userImage} alt={username} className="avatar" />
        <span>{username}</span>
      </div>
      <div className="post-body">
        <img src={coverImage} alt={title} className="cover" />
        <h3>{title}</h3>
        <p>{author}</p>
        <p>{description}</p>
      </div>
      <div className="post-actions">
        <button>Like</button>
        <button>Comment</button>
        <button>Share</button>
      </div>
    </div>
  );
};

export default BookPost;
