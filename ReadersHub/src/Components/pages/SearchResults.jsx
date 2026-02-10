import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../services/api';
import BookCard from './BookCard';
import './searchresults.css';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const searchBooks = async () => {
      if (!query || query.trim() === '') {
        setBooks([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const response = await api.get(`/books/search/?q=${encodeURIComponent(query)}`);
        setBooks(response.data);
      } catch (err) {
        console.error('Search error:', err);
        setError('Failed to search books. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    searchBooks();
  }, [query]);

  if (!query) {
    return (
      <div className="search-results-container">
        <div className="search-empty">
          <h2>🔍 Search for Books</h2>
          <p>Enter a book title or author name in the search bar above</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="search-results-container">
        <div className="search-loading">
          <div className="spinner"></div>
          <p>Searching for "{query}"...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="search-results-container">
        <div className="search-error">
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results-container">
      <div className="search-header">
        <h2>Search Results for "{query}"</h2>
        <p className="result-count">
          {books.length === 0 
            ? 'No books found' 
            : `Found ${books.length} ${books.length === 1 ? 'book' : 'books'}`
          }
        </p>
      </div>

      {books.length > 0 ? (
        <div className="search-results-grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              id={book.id}
              coverUrl={book.cover_image_url}
              title={book.title}
              author={book.author}
              description={book.description}
              username={book.user}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <div className="no-results-icon">📚</div>
          <h3>No books found</h3>
          <p>We couldn't find any books matching "{query}"</p>
          <div className="suggestions">
            <p>Try:</p>
            <ul>
              <li>Checking your spelling</li>
              <li>Using different keywords</li>
              <li>Searching for author names</li>
            </ul>
          </div>
          <Link to="/library" className="browse-library-btn">
            Browse All Books
          </Link>
        </div>
      )}
    </div>
  );
};

export default SearchResults;