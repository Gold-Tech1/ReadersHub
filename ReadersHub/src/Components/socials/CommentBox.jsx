import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './CommentBox.css'; // Make sure this file exists

const CommentBox = ({ onCommentSubmit, placeholder }) => {
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      if (onCommentSubmit) {
        await onCommentSubmit(comment.trim());
        setComment('');
      }
    } catch (err) {
      setError('Failed to post comment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="comment-box" aria-label="Comment form">
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder={placeholder || 'Write a comment...'}
        className="comment-input"
        disabled={isSubmitting}
        aria-disabled={isSubmitting}
        aria-label="Comment input"
        rows={3}
      />
      {error && <div className="comment-error" role="alert">{error}</div>}
      <button
        type="submit"
        disabled={isSubmitting || !comment.trim()}
        className="comment-submit-button"
        aria-busy={isSubmitting}
      >
        {isSubmitting ? 'Posting...' : 'Post'}
      </button>
    </form>
  );
};

CommentBox.propTypes = {
  onCommentSubmit: PropTypes.func,
  placeholder: PropTypes.string,
};

export default CommentBox;
