import React from 'react';
import PropTypes from 'prop-types';

const BookCover = ({
  imageUrl,
  title,
  author,
  size = 'md',
  onClick,
  isSelected = false,
  placeholderIcon = '📚',
}) => {
  const sizeClasses = {
    sm: 'w-24 h-36',
    md: 'w-32 h-48',
    lg: 'w-48 h-64',
  };

  return (
    <div
      className={`book-cover ${sizeClasses[size]} relative rounded-md shadow-md transition-transform 
      ${onClick ? 'cursor-pointer hover:scale-105' : ''} 
      ${isSelected ? 'ring-4 ring-blue-500' : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={`Book cover: ${title} by ${author}`}
      onKeyPress={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(e); } : undefined}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={`Cover of ${title}`}
          className="w-full h-full object-cover rounded-md"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-md">
          <span className="text-4xl" aria-hidden="true">{placeholderIcon}</span>
        </div>
      )}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2 rounded-b-md">
        <h3 className="text-white text-sm font-semibold truncate">{title}</h3>
        <p className="text-white/80 text-xs truncate">{author}</p>
      </div>
    </div>
  );
};

BookCover.propTypes = {
  imageUrl: PropTypes.string,
  title: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  onClick: PropTypes.func,
  isSelected: PropTypes.bool,
  placeholderIcon: PropTypes.string,
};

export default BookCover;
