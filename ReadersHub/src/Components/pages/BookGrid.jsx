import React from "react";
import BookCard from "./BookCard";

const BookGrid = ({ books }) => {
  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          coverUrl={book.coverUrl}
          title={book.title}
          author={book.author}
        />
      ))}
    </div>
  );
};

export default BookGrid;
