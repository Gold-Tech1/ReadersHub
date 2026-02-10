import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

const ShareButton = ({ shareOptions, shareUrl, onShare }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleShareMenu = () => setIsOpen((prev) => !prev);

  const handleShare = (option) => {
    setIsOpen(false);

    if (option === 'Copy Link') {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).then(() => {
          alert('Link copied to clipboard!');
        });
      } else {
        alert('Clipboard API not supported');
      }
    } else {
      // Build share URL based on option
      let url = '';
      const encodedUrl = encodeURIComponent(shareUrl);

      switch (option) {
        case 'Twitter':
          url = `https://twitter.com/intent/tweet?url=${encodedUrl}`;
          break;
        case 'Facebook':
          url = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
          break;
        case 'LinkedIn':
          url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
          break;
        default:
          break;
      }

      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    }

    if (onShare) onShare(option);
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div className="share-container" ref={dropdownRef}>
      <button
        onClick={toggleShareMenu}
        className="share-button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="Share options"
        type="button"
      >
        <span className="share-icon" aria-hidden="true">↗️</span> Share
      </button>

      {isOpen && (
        <div className="share-dropdown" role="menu">
          {shareOptions.map((option) => (
            <button
              key={option}
              onClick={() => handleShare(option)}
              className="share-option"
              role="menuitem"
              type="button"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

ShareButton.propTypes = {
  shareOptions: PropTypes.arrayOf(PropTypes.string),
  shareUrl: PropTypes.string.isRequired,
  onShare: PropTypes.func,
};

ShareButton.defaultProps = {
  shareOptions: ['Twitter', 'Facebook', 'LinkedIn', 'Copy Link'],
  onShare: null,
};

export default ShareButton;
