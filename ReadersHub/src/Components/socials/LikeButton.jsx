import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const EMOJIS = [
  { id: 'like', label: 'Like', symbol: '👍' },
  { id: 'dislike', label: 'dislike', symbol: '👎' },
  { id: 'love', label: 'Love', symbol: '❤️' },
  { id: 'love', label: 'Love', symbol: '🤍' },
  { id: 'haha', label: 'Haha', symbol: '😂' },
  { id: 'haha', label: 'Haha', symbol: '🤣' },
  { id: 'cry', label: 'cry', symbol: '😭' },
  { id: 'wow', label: 'Wow', symbol: '😮' },
  { id: 'sad', label: 'Sad', symbol: '😢' },
  { id: 'angry', label: 'Angry', symbol: '😡' },
];

const LikeButton = ({ initialReactions, onReact, userId }) => {
  // initialReactions is an object: { like: ['user1', 'user2'], love: ['user3'], ... }
  const [reactions, setReactions] = useState(initialReactions || {});
  const [userReaction, setUserReaction] = useState(null);

  // Find what reaction user already made (if any)
  useEffect(() => {
    if (userId && reactions) {
      const found = Object.entries(reactions).find(([reaction, users]) =>
        users.includes(userId)
      );
      setUserReaction(found ? found[0] : null);
    }
  }, [userId, reactions]);

  const handleReact = (reactionId) => {
    if (!userId) {
      console.warn('User must be logged in to react');
      return;
    }

    const newReaction = reactionId === userReaction ? null : reactionId; // toggle off if same reaction clicked

    // Optimistic UI update
    setUserReaction(newReaction);

    // Update reactions object accordingly
    setReactions(prev => {
      const updated = { ...prev };

      // Remove userId from all reactions
      Object.keys(updated).forEach(key => {
        updated[key] = updated[key].filter(u => u !== userId);
      });

      // Add userId to newReaction if not null
      if (newReaction) {
        if (!updated[newReaction]) updated[newReaction] = [];
        updated[newReaction].push(userId);
      }
      return updated;
    });

    if (onReact) {
      onReact(newReaction, userId).catch(error => {
        console.error('Reaction update failed:', error);
        // Revert UI to previous state
        setUserReaction(userReaction);
        setReactions(initialReactions);
      });
    }
  };

  // Count total reactions (sum of lengths)
  const totalReactions = Object.values(reactions).reduce((sum, users) => sum + users.length, 0);

  return (
    <div className="like-button-container" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
      <div className="emoji-buttons" style={{ display: 'flex', gap: '8px' }}>
        {EMOJIS.map(({ id, symbol, label }) => {
          const count = reactions[id]?.length || 0;
          const isActive = userReaction === id;
          return (
            <button
              key={id}
              onClick={() => handleReact(id)}
              aria-pressed={isActive}
              aria-label={`${label} ${count > 0 ? `(${count})` : ''}`}
              disabled={!userId}
              className={`emoji-button ${isActive ? 'active' : ''}`}
              style={{
                fontSize: '1.5rem',
                cursor: userId ? 'pointer' : 'not-allowed',
                backgroundColor: isActive ? '#4caf50' : 'transparent',
                border: 'none',
                outline: 'none',
                padding: 0,
              }}
              title={userId ? label : 'Login to react'}
            >
              {symbol}
              {count > 0 && <span style={{ fontSize: '0.75rem', marginLeft: '2px' }}>{count}</span>}
            </button>
          );
        })}
      </div>
      {!userId && (
        <small style={{ color: '#888' }}>Login to react</small>
      )}
      {totalReactions === 0 && <small style={{ marginLeft: '8px', color: '#888' }}>No reactions yet</small>}
    </div>
  );
};

LikeButton.propTypes = {
  initialReactions: PropTypes.object, // { like: [userId1, userId2], love: [...], ... }
  onReact: PropTypes.func, // async function(reactionId, userId)
  userId: PropTypes.string,
};

LikeButton.defaultProps = {
  initialReactions: {},
};

export default LikeButton;
