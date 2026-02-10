import React from "react";
import { Button } from "react-bootstrap";

const CustomButton = ({ children, onClick, type = "button", variant = "dark", className = "" }) => {
  return (
    <Button
      type={type}
      variant={variant}
      onClick={onClick}
      className={`w-100 rounded-3 ${className}`}
      style={{ background: "#260a58" }}
    >
      {children}
    </Button>
  );
};

export default CustomButton;
