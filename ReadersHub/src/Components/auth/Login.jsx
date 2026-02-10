import React, { useState } from "react";
import { Form, Button, Card, Container, Row, Col, Alert } from "react-bootstrap";
import axios from "axios";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validate();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    setSubmitted(false);
    return;
  }

  setErrors({});
  setApiError("");
  setSubmitted(false);

  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/api/users/login/",
      {
        email: formData.email,
        password: formData.password,
      },
      {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      }
    );

    // ✅ Save tokens to localStorage
    localStorage.setItem("access", response.data.access);
    localStorage.setItem("refresh", response.data.refresh);

    console.log("✅ Login successful:", response.data);

    setSubmitted(true);

    // ✅ Redirect to profile
    setTimeout(() => {
      window.location.href = "/profile";
    }, 1000);
  } catch (error) {
    console.error("Login error:", error);
    if (error.response && error.response.status === 401) {
      setApiError("❌ Invalid email or password.");
    } else {
      setApiError("⚠️ Something went wrong. Please try again.");
    }
  }
};


  return (
    <Container fluid className="vh-100 d-flex justify-content-center align-items-center bg-light">
      <Row className="w-100 justify-content-center">
        <Col md={6} lg={4}>
          <Card className="shadow-lg border-0 rounded-4 p-4">
            <Card.Body>
              <h2 className="text-center mb-4" style={{ color: "#260a58" }}>
                Welcome Back 👋
              </h2>
              <p className="text-center text-muted mb-4">
                Please login to your account
              </p>

              {submitted && (
                <Alert variant="success" className="text-center">
                  ✅ Login successful! Redirecting...
                </Alert>
              )}

              {apiError && (
                <Alert variant="danger" className="text-center">
                  {apiError}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                {/* Email */}
                <Form.Group controlId="formBasicEmail" className="mb-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="rounded-3"
                    isInvalid={!!errors.email}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Password */}
                <Form.Group controlId="formBasicPassword" className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="rounded-3"
                    isInvalid={!!errors.password}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.password}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Forgot password */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Form.Check type="checkbox" label="Remember me" />
                  <a href="/forgot-password" className="text-decoration-none">
                    Forgot Password?
                  </a>
                </div>

                {/* Button */}
                <Button
                  variant="dark"
                  type="submit"
                  className="w-100 rounded-3"
                  style={{ background: "#260a58" }}
                >
                  Login
                </Button>
              </Form>

              <p className="text-center mt-4 mb-0">
                Don’t have an account?{" "}
                <a href="/register" style={{ color: "#260a58", fontWeight: "bold" }}>
                  Register
                </a>
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
