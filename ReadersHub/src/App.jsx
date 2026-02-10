import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/layout/Navbar';
import HomePage from './Components/pages/HomePage';
import Footer from './Components/layout/Footer';
import TrendingBooks from './Components/trendingbooks/TrendingBooks';
import BookDetailsPage from './Components/pages/BookDetailPage';
import Login from './Components/auth/Login';
import Register from './Components/auth/Register';
import AboutUs from './Components/pages/AboutUs';
import BookPage from './Components/books/BookPage';
import Library from './Components/pages/Library';
import Learn from './Components/books/Learn';
import Books from './Components/pages/Books';
import ProfilePage from './Components/pages/ProfilePage';
import BookUploadPage from './Components/books/BookUploadPage';
import SearchResults from './Components/pages/SearchResults';

// import Library from './Components/pages/Library';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />   {/* ✅ homepage */}
        <Route path="/trending" element={<TrendingBooks />} /> {/* ✅ separate route */}
        <Route path="/books/:id" element={<BookDetailsPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/bookpage" element={<BookPage />} />
        <Route path='/library' element={<Library />} />
        <Route path='/learn' element={<Learn />} />
        <Route path="/books" element={<Books />} /> {/* ✅ books route */}
        <Route path='/profile' element={<ProfilePage />} />
        <Route path='upload-book' element={<BookUploadPage />} />
        <Route path='/search' element={<SearchResults />} />
      
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
