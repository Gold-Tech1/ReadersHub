import React from "react";
import { Toast, ToastContainer } from "react-bootstrap";

const ToastNotification = ({ 
  show, 
  onClose, 
  message, 
  delay = 3000, 
  type = "success" // can be: success, danger, warning, info, dark, light
}) => {
  return (
    <ToastContainer position="top-end" className="p-3" style={{ zIndex: 1050 }}>
      <Toast
        show={show}
        onClose={onClose}
        delay={delay}
        autohide
        bg={type}   // dynamic type here
        animation
      >
        <Toast.Header closeButton={false}>
          <strong className="me-auto">Notification</strong>
        </Toast.Header>
        <Toast.Body className="text-white">{message}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
};

export default ToastNotification;


// Example inside Login.jsx
{/* <ToastNotification 
  show={showToast} 
  onClose={() => setShowToast(false)} 
  message="Login failed!" 
  type="danger" 
/> */}




// Example when adding a book
{/* <ToastNotification 
  show={showToast} 
  onClose={() => setShowToast(false)} 
  message="Book added successfully!" 
  type="success" 
/> */}


