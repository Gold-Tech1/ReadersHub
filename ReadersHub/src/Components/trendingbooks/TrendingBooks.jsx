// src/Components/trendingbooks/TrendingBooks.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './trendingbooks.css';

const books = [
  { id: 1, image: '/TrendingIMG/book1.jpg' },
  { id: 2, image: '/TrendingIMG/book2.jpg' },
  { id: 3, image: '/TrendingIMG/book3.jpg' },
  { id: 4, image: '/TrendingIMG/book4.jpg' },
  { id: 5, image: '/TrendingIMG/book5.jpg' },
  { id: 6, image: '/TrendingIMG/book6.jpg' },
  { id: 7, image: '/TrendingIMG/book7.jpg' },
  { id: 8, image: '/TrendingIMG/book8.jpg' },
  { id: 9, image: '/TrendingIMG/book9.jpg' },
  { id: 10, image: '/TrendingIMG/book10.jpg' },
];

const TrendingBooks = () => {
  const navigate = useNavigate();
  const allBooks = [...books, ...books]; // for scrolling effect

  const handleClick = (id) => {
    navigate(`/book/${id}`);
  };

  return (
    <div className="trending-books-container">
      <h3 className="mb-3 fw-bold smart_luck">TRENDING BOOKS</h3>
      <div className="marquee">
        <div className="marquee-content">
          {allBooks.map((book, index) => (
            <div
              className="book-item"
              key={index}
              onClick={() => handleClick(book.id)}
              style={{ cursor: 'pointer' }}
            >
              <img src={book.image} alt={`Book ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingBooks;
