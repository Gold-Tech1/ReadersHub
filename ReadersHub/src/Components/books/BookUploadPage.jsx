import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BookUpload from "./BookUpload";

const BookUploadPage = () => {
  const navigate = useNavigate();

  const handleUpload = async (data) => {
    const token = localStorage.getItem("access");
    if (!token) {
      alert("You need to login first");
      return;
    }

    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("author", data.author);
    formData.append("description", data.description);
    formData.append("content", data.content); // ✅ matches backend
    if (data.cover_image) {
      formData.append("cover_image", data.cover_image);
    } // ✅ matches backend

    try {
      await axios.post("http://127.0.0.1:8000/api/books/", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          // "Content-Type": "multipart/form-data",
        },
      });

      alert("Book uploaded successfully ✅");
      navigate("/profile");
    } catch (err) {
      console.error("Upload error:", err);
      console.error("Error response:", err.response?.data); // ✅ Add this to see backend errors
      alert("Failed to upload book. Please try again.");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Upload a Book</h2>
      <BookUpload onUpload={handleUpload} />
    </div>
  );
};

export default BookUploadPage;
