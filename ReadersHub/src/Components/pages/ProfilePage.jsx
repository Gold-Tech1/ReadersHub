import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Tab,
  Nav,
  Spinner,
  Image,
  Button,
  Badge,
  Alert,
} from "react-bootstrap";
import {
  BsBook,
  BsHeartFill,
  BsPencilSquare,
  BsGearFill,
  BsPlusCircle,
} from "react-icons/bs";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./ProfilePage.css";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [books, setBooks] = useState([]);
  const [activeTab, setActiveTab] = useState("books");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setIsLoading(true);
        const token = localStorage.getItem("access");

        if (!token) {
          navigate("/login");
          return;
        }

        // Fetch user profile
        const response = await axios.get(
          "http://127.0.0.1:8000/api/users/profile/",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setUser(response.data);

        // Fetch books separately if profile API doesn't include them
        // Fetch user's own books using the my-books endpoint
      const booksResponse = await axios.get(
        "http://127.0.0.1:8000/api/books/my-books/",  // ✅ Use the my-books endpoint
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setBooks(booksResponse.data);
      } catch (err) {
        console.error("Profile fetch error:", err);
        if (err.response?.status === 401) {
          setError("Session expired. Please log in again.");
          navigate("/login");
        } else {
          setError("Failed to load profile data.");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, [navigate, refreshKey]);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center my-5">
        <Spinner animation="border" variant="success" />
      </div>
    );
  }

  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
        <div className="text-center">
          <Button variant="dark" onClick={() => navigate("/login")}>
            Go to Login
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="profile-page py-4">
      {/* Profile Header */}
      <Row className="mb-4">
        <Col md={3} className="text-center">
          <Image
            src={user?.avatar || "/images/default-avatar.jpg"}
            roundedCircle
            fluid
            className="profile-avatar mb-3"
          />
          <Button variant="outline-secondary" size="sm">
            <BsGearFill className="me-1" /> Edit Profile
          </Button>
        </Col>

        <Col md={9}>
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h1 className="mb-1">{user?.username}</h1>
              <p className="text-muted mb-2">{user?.email}</p>
              <p className="mb-3">{user?.bio || "No bio yet..."}</p>

              <div className="d-flex gap-4 mb-3">
                <div>
                  <strong>{books.length}</strong>
                  <span className="text-muted"> Books</span>
                </div>
                <div>
                  <strong>{user?.follower_count || 0}</strong>
                  <span className="text-muted"> Followers</span>
                </div>
                <div>
                  <strong>{user?.following_count || 0}</strong>
                  <span className="text-muted"> Following</span>
                </div>
              </div>
            </div>

            <div className="d-flex flex-column align-items-end gap-2">
              <Button variant="success" size="sm" as={Link} to="/upload-book">
                <BsPlusCircle className="me-1" /> Add Book
              </Button>
              <Button variant="outline-dark" size="sm" onClick={handleRefresh}>
                🔄 Refresh
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      {/* Tabs Section */}
      <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
        <Row>
          <Col>
            <Nav variant="tabs" className="mb-4">
              <Nav.Item>
                <Nav.Link eventKey="books">
                  <BsBook className="me-1" /> My Books
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="reviews">
                  <BsPencilSquare className="me-1" /> Reviews
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="liked">
                  <BsHeartFill className="me-1" /> Liked Books
                </Nav.Link>
              </Nav.Item>
            </Nav>

            <Tab.Content>
              {/* Books Tab */}
              <Tab.Pane eventKey="books">
                {books.length > 0 ? (
                  <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                    {books.map((book) => (
                      <Col key={book.id}>
                        <BookCard book={book} />
                      </Col>
                    ))}
                  </Row>
                ) : (
                  <Card>
                    <Card.Body className="text-center py-5">
                      <p className="text-muted">No books posted yet.</p>
                      <Button as={Link} to="/upload-book" variant="outline-success">
                        Add Your First Book
                      </Button>
                    </Card.Body>
                  </Card>
                )}
              </Tab.Pane>

              {/* Other Tabs */}
              <Tab.Pane eventKey="reviews">
                <Card>
                  <Card.Body className="text-center py-5 text-muted">
                    No reviews yet
                  </Card.Body>
                </Card>
              </Tab.Pane>

              <Tab.Pane eventKey="liked">
                <Card>
                  <Card.Body className="text-center py-5 text-muted">
                    No liked books yet
                  </Card.Body>
                </Card>
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    </Container>
  );
};

// Book Card Component
const BookCard = ({ book }) => (
  <Card className="h-100 book-card">
    <Link to={`/books/${book.id}`}>
      <Card.Img
        variant="top"
        src={book.cover_image || "/images/default-book-cover.jpg"}
      />
    </Link>
    <Card.Body>
      <Card.Title className="fs-6">
        <Link to={`/books/${book.id}`} className="text-decoration-none">
          {book.title}
        </Link>
      </Card.Title>
      <Card.Text className="text-muted small">{book.author}</Card.Text>
      {book.genre && (
        <Badge bg="light" text="dark" className="me-1">
          {book.genre}
        </Badge>
      )}
      {book.rating && (
        <Badge bg="warning" text="dark">
          ⭐ {book.rating}
        </Badge>
      )}
    </Card.Body>
  </Card>
);

export default ProfilePage;
