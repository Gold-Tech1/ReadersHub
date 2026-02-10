import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

export const useBooks = (initialQuery = '') => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState(initialQuery);
  const [totalResults, setTotalResults] = useState(0);

  const fetchBooks = useCallback(
    async (searchQuery = '', page = 1) => {
      setLoading(true);
      setError(null);
      try {
        const { results, total } = await api.getBooks(searchQuery, page);
        if (page === 1) {
          setBooks(results);
        } else {
          setBooks((prev) => [...prev, ...results]);
        }
        setTotalResults(total);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const addBook = useCallback(
    async (bookData) => {
      setLoading(true);
      try {
        const newBook = await api.addBook(bookData);
        setBooks((prev) => [newBook, ...prev]);
        return newBook;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const deleteBook = useCallback(
    async (bookId) => {
      setLoading(true);
      try {
        await api.deleteBook(bookId);
        setBooks((prev) => prev.filter((book) => book.id !== bookId));
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query !== initialQuery) {
        fetchBooks(query);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query, initialQuery, fetchBooks]);

  return {
    books,
    loading,
    error,
    query,
    setQuery,
    fetchBooks,
    addBook,
    deleteBook,
    totalResults,
  };
};
