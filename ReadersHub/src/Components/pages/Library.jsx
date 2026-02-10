
import React, { useEffect, useState } from "react";
import api from "../services/api";
import BookCard from "./BookCard";
import "./library.css";

const Library = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/books/")
      .then((res) => {
        setBooks(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load books");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="library-wrapper">
      {books.map((book) => (
        <BookCard
          key={book.id}
          id={book.id}                       
          coverUrl={book.cover_image_url}
          title={book.title}
          author={book.author}
          description={book.description}
          username={book.user}           
          // userImage={book.user_image}     // optional if you add in serializer
        />
      ))}
    </div>
  );
};

export default Library;
