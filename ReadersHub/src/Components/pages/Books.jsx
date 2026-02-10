import React, { useEffect, useState } from 'react';

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch books from your Django API
    fetch('http://127.0.0.1:8000/api/books/')
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching books:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading books...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>All Books</h2>
      {books.length === 0 ? (
        <p>No books found</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
              <p>{book.description}</p>
              {book.cover_image && (
                <img src={book.cover_image} alt={book.title} width="120" />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Books;
