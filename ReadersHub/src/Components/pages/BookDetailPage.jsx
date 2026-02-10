import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import "./bookdetailspage.css";

const BookDetailsPage = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [chapters, setChapters] = useState([]);
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  
  // Table of Contents state
  const [showTOC, setShowTOC] = useState(false);
  
  const WORDS_PER_PAGE = 500;

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}/`);
        setBook(res.data);
        
        if (res.data.content) {
          const parsedChapters = parseChapters(res.data.content);
          setChapters(parsedChapters);
          setTotalPages(parsedChapters.reduce((acc, ch) => acc + ch.pages.length, 0));
        }
      } catch (error) {
        console.error("Error fetching book:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  // Parse content into chapters with pages - EACH CHAPTER STARTS A NEW PAGE
  const parseChapters = (content) => {
    if (!content) return [];
    
    // Split by chapter markers [CHAPTER: Title]
    const chapterRegex = /\[CHAPTER:\s*([^\]]+)\]/g;
    const parts = content.split(chapterRegex);
    
    const parsedChapters = [];
    
    // If no chapters found, treat entire content as one chapter
    if (parts.length === 1) {
      const pages = splitIntoPages(parts[0], WORDS_PER_PAGE);
      return [{
        title: "Full Content",
        content: parts[0],
        pages: pages,
        startPage: 1
      }];
    }
    
    let pageCounter = 1;
    
    // Process chapters (skip first empty element)
    for (let i = 1; i < parts.length; i += 2) {
      const title = parts[i].trim();
      const chapterContent = parts[i + 1] ? parts[i + 1].trim() : "";
      
      if (chapterContent) {
        // ✅ Each chapter gets its own pages
        const pages = splitIntoPages(chapterContent, WORDS_PER_PAGE);
        
        parsedChapters.push({
          title: title,
          content: chapterContent,
          pages: pages,
          startPage: pageCounter
        });
        
        pageCounter += pages.length;
      }
    }
    
    return parsedChapters;
  };

  const splitIntoPages = (content, wordsPerPage) => {
    if (!content) return [];
    
    const words = content.trim().split(/\s+/);
    const pages = [];
    
    for (let i = 0; i < words.length; i += wordsPerPage) {
      const pageWords = words.slice(i, i + wordsPerPage);
      pages.push(pageWords.join(' '));
    }
    
    return pages.length > 0 ? pages : [""];
  };

  // Get current page content and chapter
  const getCurrentPageContent = () => {
    let pageCount = 0;
    
    for (let i = 0; i < chapters.length; i++) {
      const chapter = chapters[i];
      if (currentPage <= pageCount + chapter.pages.length) {
        const pageIndexInChapter = currentPage - pageCount - 1;
        if (currentChapterIndex !== i) {
          setCurrentChapterIndex(i);
        }
        
        // ✅ Add chapter title at the beginning of first page of chapter
        const pageContent = chapter.pages[pageIndexInChapter] || "";
        if (pageIndexInChapter === 0) {
          return {
            isFirstPageOfChapter: true,
            chapterTitle: chapter.title,
            content: pageContent
          };
        }
        
        return {
          isFirstPageOfChapter: false,
          chapterTitle: chapter.title,
          content: pageContent
        };
      }
      pageCount += chapter.pages.length;
    }
    
    return {
      isFirstPageOfChapter: false,
      chapterTitle: "",
      content: ""
    };
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePageSelect = (pageNum) => {
    setCurrentPage(pageNum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChapterClick = (chapterIndex) => {
    const chapter = chapters[chapterIndex];
    setCurrentPage(chapter.startPage);
    setCurrentChapterIndex(chapterIndex);
    setShowTOC(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return <div className="loading-message"><p>Loading book details...</p></div>;
  }
  
  if (!book) {
    return <div className="error-message"><p>Book not found.</p></div>;
  }

  const coverUrl = book.cover_image_url || "/placeholder.jpg";
  const currentPageData = getCurrentPageContent();
  const currentChapter = chapters[currentChapterIndex];

  return (
    <div className="book-details-wrapper">
      {/* Book Info Section */}
      <div className="book-info-section">
        <div className="book-header">
          <img
            src={coverUrl}
            alt={book.title}
            className="book-details-cover"
          />
          <div className="book-meta">
            <h1 className="book-details-title">{book.title}</h1>
            <h3 className="book-details-author">by {book.author}</h3>
            <p className="book-details-description">{book.description}</p>
            <div className="book-stats">
              <span className="uploaded-by">Uploaded by: {book.user}</span>
              {totalPages > 0 && (
                <span className="total-pages-info">📖 {totalPages} pages • {chapters.length} chapters</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Reading Section */}
      {book.content && book.content.trim() ? (
        <div className="reading-section">
          <div className="page-header">
            <div className="page-header-left">
              <h2>Read Book</h2>
              {currentChapter && (
                <p className="current-chapter">📚 {currentChapter.title}</p>
              )}
            </div>
            <div className="header-controls">
              {chapters.length > 1 && (
                <button 
                  onClick={() => setShowTOC(!showTOC)}
                  className="toc-toggle-btn"
                >
                  📑 {showTOC ? 'Hide' : 'Show'} Contents
                </button>
              )}
              <span className="page-indicator">
                Page {currentPage} of {totalPages}
              </span>
            </div>
          </div>

          {/* Table of Contents Dropdown - ✅ FIXED */}
          {showTOC && chapters.length > 1 && (
            <div className="toc-container">
              <h3 className="toc-title">Table of Contents</h3>
              <ul className="toc-list">
                {chapters.map((chapter, index) => (
                  <li 
                    key={index}
                    className={`toc-item ${index === currentChapterIndex ? 'active' : ''}`}
                    onClick={() => handleChapterClick(index)}
                  >
                    <span className="toc-chapter-title">{chapter.title}</span>
                    <span className="toc-page-number">Page {chapter.startPage}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Book Content Page - ✅ SHOWS CHAPTER TITLE ON FIRST PAGE */}
          <div className="book-page-content">
            {currentPageData.isFirstPageOfChapter && (
              <h2 className="chapter-title-display">{currentPageData.chapterTitle}</h2>
            )}
            <p className="page-text">{currentPageData.content}</p>
          </div>

          {/* Pagination Controls */}
          <div className="reader-pagination">
            <button 
              onClick={handlePrevPage} 
              disabled={currentPage === 1}
              className="page-nav-btn"
            >
              ← Previous
            </button>

            <div className="page-numbers">
              {currentPage > 3 && (
                <>
                  <button 
                    onClick={() => handlePageSelect(1)}
                    className="page-num-btn"
                  >
                    1
                  </button>
                  {currentPage > 4 && <span className="page-ellipsis">...</span>}
                </>
              )}

              {[...Array(totalPages)].map((_, index) => {
                const pageNum = index + 1;
                if (
                  pageNum >= currentPage - 2 &&
                  pageNum <= currentPage + 2
                ) {
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageSelect(pageNum)}
                      className={`page-num-btn ${currentPage === pageNum ? 'active' : ''}`}
                    >
                      {pageNum}
                    </button>
                  );
                }
                return null;
              })}

              {currentPage < totalPages - 2 && (
                <>
                  {currentPage < totalPages - 3 && <span className="page-ellipsis">...</span>}
                  <button 
                    onClick={() => handlePageSelect(totalPages)}
                    className="page-num-btn"
                  >
                    {totalPages}
                  </button>
                </>
              )}
            </div>

            <button 
              onClick={handleNextPage} 
              disabled={currentPage === totalPages}
              className="page-nav-btn"
            >
              Next →
            </button>
          </div>

          {/* Progress Bar */}
          <div className="reading-progress-container">
            <div 
              className="reading-progress-bar"
              style={{ width: `${(currentPage / totalPages) * 100}%` }}
            />
          </div>
          <p className="progress-text">
            {Math.round((currentPage / totalPages) * 100)}% completed
          </p>
        </div>
      ) : (
        <div className="no-content-message">
          <p>📚 Content not available for this book.</p>
          <p className="subtitle">This book was uploaded before the reading feature was added.</p>
        </div>
      )}
    </div>
  );
};

export default BookDetailsPage;