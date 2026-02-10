import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

const Toast = ({
  message,
  type = 'info',
  duration = 5000,
  onDismiss,
  position = 'bottom-right',
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let timer;
    if (duration) {
      timer = setTimeout(() => {
        dismissToast();
      }, duration);
    }
    return () => clearTimeout(timer);
  }, [duration]);

  const dismissToast = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onDismiss) onDismiss();
    }, 300); // Match this with CSS transition duration
  };

  if (!isVisible) return null;

  return (
    <div
      className={`toast toast--${type} toast--${position} ${
        isExiting ? 'toast--exiting' : ''
      }`}
      role="alert"
      aria-live="assertive"
    >
      <div className="toast__content">
        <div className="toast__message">{message}</div>
        <button
          className="toast__close-button"
          onClick={dismissToast}
          aria-label="Dismiss toast"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

Toast.propTypes = {
  message: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
  type: PropTypes.oneOf(['info', 'success', 'warning', 'error']),
  duration: PropTypes.number,
  onDismiss: PropTypes.func,
  position: PropTypes.oneOf([
    'top-left',
    'top-center',
    'top-right',
    'bottom-left',
    'bottom-center',
    'bottom-right',
  ]),
};

export default Toast;