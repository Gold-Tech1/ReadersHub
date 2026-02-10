import React from "react";
import { Form } from "react-bootstrap";

const CustomInput = ({ label, type = "text", placeholder, value, onChange, error }) => {
  return (
    <Form.Group className="mb-3">
      <Form.Label>{label}</Form.Label>
      <Form.Control
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="rounded-3"
        isInvalid={!!error}
      />
      {error && <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>}
    </Form.Group>
  );
};

export default CustomInput;
