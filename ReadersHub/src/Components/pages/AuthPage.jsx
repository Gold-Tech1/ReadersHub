import React, { useState } from 'react';
import { Container, Row, Col, Card, Tab, Nav, Form, Button, Spinner, Alert, InputGroup } from 'react-bootstrap';
import { BsArrowRight, BsPersonPlus, BsLock, BsGoogle, BsFacebook, BsEye, BsEyeSlash } from 'react-icons/bs';
import { Link, useNavigate } from 'react-router-dom';
import './AuthPage.css';

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState({
    loginEmail: '',
    loginPassword: '',
    registerUsername: '',
    registerEmail: '',
    registerPassword: '',
    registerConfirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  // New states for password visibility
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showRegisterConfirmPassword, setShowRegisterConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const toggleShowLoginPassword = () => setShowLoginPassword(prev => !prev);
  const toggleShowRegisterPassword = () => setShowRegisterPassword(prev => !prev);
  const toggleShowRegisterConfirmPassword = () => setShowRegisterConfirmPassword(prev => !prev);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      // Replace with actual API call
      const response = await fetch('/api/auth/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: formData.loginEmail,
          password: formData.loginPassword
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      localStorage.setItem('token', data.access);
      navigate('/');
    } catch (err) {
      setErrors(prev => ({ ...prev, login: err.message }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    // Simple validation
    const newErrors = {};
    if (formData.registerPassword !== formData.registerConfirmPassword) {
      newErrors.register = 'Passwords do not match';
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    try {
      // Replace with actual API call
      const response = await fetch('/api/auth/register/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: formData.registerUsername,
          email: formData.registerEmail,
          password: formData.registerPassword
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      localStorage.setItem('token', data.access);
      navigate('/');
    } catch (err) {
      setErrors(prev => ({ ...prev, register: err.message }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container className="auth-page py-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-sm">
            <Card.Body className="p-4 p-md-5">
              <div className="text-center mb-4">
                <img 
                  src="/logo.png" 
                  alt="ReadersHub Logo" 
                  className="img-fluid mb-3" 
                  style={{ maxHeight: '60px' }}
                />
                <h2>Welcome to ReadersHub</h2>
                <p className="text-muted">Join our community of book lovers</p>
              </div>

              <Tab.Container activeKey={activeTab}>
                <Nav variant="pills" className="mb-4 justify-content-center">
                  <Nav.Item>
                    <Nav.Link 
                      eventKey="login" 
                      onClick={() => setActiveTab('login')}
                      className="d-flex align-items-center"
                    >
                      <BsLock className="me-2" /> Login
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link 
                      eventKey="register" 
                      onClick={() => setActiveTab('register')}
                      className="d-flex align-items-center"
                    >
                      <BsPersonPlus className="me-2" /> Register
                    </Nav.Link>
                  </Nav.Item>
                </Nav>

                <Tab.Content>
                  {/* Login Tab */}
                  <Tab.Pane eventKey="login">
                    {errors.login && (
                      <Alert variant="danger" className="mb-4">
                        {errors.login}
                      </Alert>
                    )}

                    <Form onSubmit={handleLogin}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="loginEmail"
                          value={formData.loginEmail}
                          onChange={handleChange}
                          required
                          placeholder="reader@example.com"
                        />
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label>Password</Form.Label>
                        <InputGroup>
                          <Form.Control
                            type={showLoginPassword ? 'text' : 'password'}
                            name="loginPassword"
                            value={formData.loginPassword}
                            onChange={handleChange}
                            required
                            minLength="8"
                            placeholder="••••••••"
                          />
                          <Button
                            variant="outline-secondary"
                            onClick={toggleShowLoginPassword}
                            tabIndex={-1}
                            aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                          >
                            {showLoginPassword ? <BsEyeSlash /> : <BsEye />}
                          </Button>
                        </InputGroup>
                        <div className="text-end mt-2">
                          <Link to="/forgot-password" className="text-decoration-none small">
                            Forgot password?
                          </Link>
                        </div>
                      </Form.Group>

                      <Button 
                        type="submit" 
                        variant="success" 
                        className="w-100 mb-3"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <Spinner animation="border" size="sm" />
                        ) : (
                          <>
                            Login <BsArrowRight />
                          </>
                        )}
                      </Button>

                      <div className="text-center mb-3">
                        <small className="text-muted">Or continue with</small>
                      </div>

                      <div className="d-flex gap-3 mb-4">
                        <Button variant="outline-danger" className="flex-grow-1">
                          <BsGoogle className="me-2" /> Google
                        </Button>
                        <Button variant="outline-primary" className="flex-grow-1">
                          <BsFacebook className="me-2" /> Facebook
                        </Button>
                      </div>

                      <div className="text-center">
                        <p className="mb-0">
                          Don't have an account?{' '}
                          <Button 
                            variant="link" 
                            className="p-0 text-decoration-none"
                            onClick={() => setActiveTab('register')}
                          >
                            Sign up
                          </Button>
                        </p>
                      </div>
                    </Form>
                  </Tab.Pane>

                  {/* Register Tab */}
                  <Tab.Pane eventKey="register">
                    {errors.register && (
                      <Alert variant="danger" className="mb-4">
                        {errors.register}
                      </Alert>
                    )}

                    <Form onSubmit={handleRegister}>
                      <Form.Group className="mb-3">
                        <Form.Label>Username</Form.Label>
                        <Form.Control
                          type="text"
                          name="registerUsername"
                          value={formData.registerUsername}
                          onChange={handleChange}
                          required
                          minLength="3"
                          placeholder="booklover123"
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="registerEmail"
                          value={formData.registerEmail}
                          onChange={handleChange}
                          required
                          placeholder="reader@example.com"
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <InputGroup>
                          <Form.Control
                            type={showRegisterPassword ? 'text' : 'password'}
                            name="registerPassword"
                            value={formData.registerPassword}
                            onChange={handleChange}
                            required
                            minLength="8"
                            placeholder="••••••••"
                          />
                          <Button
                            variant="outline-secondary"
                            onClick={toggleShowRegisterPassword}
                            tabIndex={-1}
                            aria-label={showRegisterPassword ? 'Hide password' : 'Show password'}
                          >
                            {showRegisterPassword ? <BsEyeSlash /> : <BsEye />}
                          </Button>
                        </InputGroup>
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label>Confirm Password</Form.Label>
                        <InputGroup>
                          <Form.Control
                            type={showRegisterConfirmPassword ? 'text' : 'password'}
                            name="registerConfirmPassword"
                            value={formData.registerConfirmPassword}
                            onChange={handleChange}
                            required
                            placeholder="••••••••"
                            isInvalid={!!errors.register}
                          />
                          <Button
                            variant="outline-secondary"
                            onClick={toggleShowRegisterConfirmPassword}
                            tabIndex={-1}
                            aria-label={showRegisterConfirmPassword ? 'Hide password' : 'Show password'}
                          >
                            {showRegisterConfirmPassword ? <BsEyeSlash /> : <BsEye />}
                          </Button>
                          <Form.Control.Feedback type="invalid">
                            {errors.register}
                          </Form.Control.Feedback>
                        </InputGroup>
                      </Form.Group>

                      <Button 
                        type="submit" 
                        variant="primary" 
                        className="w-100 mb-3"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <Spinner animation="border" size="sm" />
                        ) : (
                          <>
                            Create Account <BsArrowRight />
                          </>
                        )}
                      </Button>

                      <div className="text-center">
                        <p className="mb-0">
                          Already have an account?{' '}
                          <Button 
                            variant="link" 
                            className="p-0 text-decoration-none"
                            onClick={() => setActiveTab('login')}
                          >
                            Log in
                          </Button>
                        </p>
                      </div>
                    </Form>
                  </Tab.Pane>
                </Tab.Content>
              </Tab.Container>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AuthPage;
