import React from "react";
import { Card } from "react-bootstrap";

const CustomCard = ({ children }) => {
  return (
    <Card className="shadow-lg border-5 rounded-4 p-4">
      <Card.Body>{children}</Card.Body>
    </Card>
  );
};

export default CustomCard;
