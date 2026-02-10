import React, { useState } from "react";
import "./bookpostform.css";

const BookPostForm = ({ onSubmit }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBook = {
      title,
      author,
      year,
      genre,
      description,
      coverImage,
    };

    onSubmit(newBook);

    // Reset form
    setTitle("");
    setAuthor("");
    setYear("");
    setGenre("");
    setDescription("");
    setCoverImage("");
  };

  return (
    <form className="bookpostform-container" onSubmit={handleSubmit}>
      <h2>Share a Book</h2>

      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Year Published"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />

      <input
        type="text"
        placeholder="Genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />

      <textarea
        placeholder="Short Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Cover Image URL"
        value={coverImage}
        onChange={(e) => setCoverImage(e.target.value)}
      />

      <button type="submit">Post Book</button>
    </form>
  );
};

export default BookPostForm;
