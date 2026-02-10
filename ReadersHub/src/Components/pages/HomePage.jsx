import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { BsBookmark, BsStarFill, BsArrowRight } from 'react-icons/bs';
import './HomePage.css';
import TrendingBooks from '../trendingbooks/TrendingBooks';

const HomePage = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [recentReviews, setRecentReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const booksResponse = await fetch('/api/books/featured/');
        const reviewsResponse = await fetch('/api/reviews/recent/');
        const booksData = await booksResponse.json();
        const reviewsData = await reviewsResponse.json();

        setFeaturedBooks(booksData);
        setRecentReviews(reviewsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" variant="success" />
      </div>
    );
  }

  return (
    <div className="homepage-wrapper">
      <Container className="home-page py-4 d-flex flex-column justify-content-center min-vh-100"> {/* ← Key changes here */}
  {/* Hero Section */}
  <Row className="hero-section justify-content-center align-items-center text-center"> {/* ← Centering added */}
    <Col md={0} lg={0} className="hero-text"> {/* ← Adjusted column width */}
      <h1 className="hero-title1">
        "Your gateway to endless reading adventures"<br />
      </h1>
      <h3 className="display-5 fw-bold mb-3">Discover Your Next Favorite Book</h3>
      <p className="lead mb-4">
        Join thousands of readers sharing their literary journeys on ReadersHub.
      </p>
      <hr className="full-width-divider" /> {/* ← Centered horizontal rule */}
      <Button as={Link} to="/library" variant="success" size="lg" className="hero-btn">
        Browse Library <BsArrowRight />
      </Button>
    </Col>
  </Row>
        {/* ✅ Trending Books Marquee */}
        <section className="trending-books-section">
          <TrendingBooks />
        </section>

        

          
        {/* Recent Reviews */}
        <section>
          <h2 className="mb-4">Recent Community Reviews</h2>
          <Row>
            {recentReviews.length > 0 ? (
              recentReviews.map((review) => (
                <Col key={review.id} md={6} lg={4} className="mb-4">
                  <ReviewCard review={review} />
                </Col>
              ))
            ) : (
              <p>No recent reviews available.</p>
            )}
          </Row>
        </section>
      </Container>
    </div>
  );
};

// Book Card Component
const BookCard = ({ book }) => (
  <Card className="h-100 book-card shadow-sm">
    <Card.Img
      variant="top"
      src={book.cover_image_url || '/images/default-book-cover.jpg'}
      alt={book.title}
      className="book-cover"
    />
    <Card.Body>
      <Card.Title className="book-title">{book.title}</Card.Title>
      <Card.Text className="text-muted book-author">{book.author}</Card.Text>
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-1">
          <BsStarFill className="text-warning" /> <span>{book.rating || 'N/A'}</span>
        </div>
        <Button variant="outline-success" size="sm" aria-label={`Bookmark ${book.title}`}>
          <BsBookmark />
        </Button>
      </div>
    </Card.Body>
  </Card>
);

// Review Card Component
const ReviewCard = ({ review }) => (
  <Card className="h-100 shadow-sm review-card">
    <Card.Body>
      <div className="d-flex mb-3 align-items-center">
        <img
          src={review.user.avatar || '/images/default-avatar.jpg'}
          alt={review.user.name}
          className="rounded-circle me-3 review-avatar"
          width="40"
          height="40"
        />
        <div>
          <h6 className="mb-0">{review.user.name}</h6>
          <small className="text-muted">
            Reviewed {new Date(review.created_at).toLocaleDateString()}
          </small>
        </div>
      </div>
      <h5 className="review-book-title">"{review.book.title}"</h5>
      <div className="mb-2">
        {[...Array(5)].map((_, i) => (
          <BsStarFill
            key={i}
            className={i < review.rating ? 'text-warning' : 'text-secondary'}
          />
        ))}
      </div>
      <Card.Text className="review-content">
        {review.content.length > 150
          ? `${review.content.substring(0, 150)}...`
          : review.content}
      </Card.Text>
      <Button variant="link" size="sm" className="px-0 read-full-review-btn">
        Read full review
      </Button>
    </Card.Body>
  </Card>
);

export default HomePage;
