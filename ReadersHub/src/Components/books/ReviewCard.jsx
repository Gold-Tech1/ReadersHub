import React, { useState } from "react";
import { FaThumbsUp, FaComment, FaShare } from "react-icons/fa";
import "./reviewcard.css"; // optional CSS file

const ReviewCard = ({ review }) => {
  const [likes, setLikes] = useState(review.likes || 0);
  const [userLiked, setUserLiked] = useState(false);

  const handleLike = () => {
    if (userLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setUserLiked(!userLiked);
  };

  return (
    <div className="review-card">
      <div className="review-header">
        <img
          src={review.userImage}
          alt={review.username}
          className="review-avatar"
        />
        <div>
          <h4>{review.username}</h4>
          <p className="review-date">{review.date}</p>
        </div>
      </div>

      {/* ⭐ Star Rating */}
      <div className="review-rating">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} className={index < review.rating ? "star filled" : "star"}>
            ★
          </span>
        ))}
      </div>

      {/* Review text */}
      <p className="review-text">{review.text}</p>

      {/* Actions: Like, Comment, Share */}
      <div className="review-actions">
        <button onClick={handleLike} className={userLiked ? "liked" : ""}>
          <FaThumbsUp /> {likes}
        </button>
        <button>
          <FaComment /> Comment
        </button>
        <button>
          <FaShare /> Share
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
