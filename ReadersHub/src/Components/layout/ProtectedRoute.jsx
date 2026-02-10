import React from 'react';
import PropTypes from 'prop-types';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ 
  children, 
  isAuthenticated, 
  redirectPath = '/login',
  role,
  requiredRole,
  loadingComponent = <div>Loading...</div>,
  isLoading = false,
}) => {
  const location = useLocation();

  if (isLoading) {
    return loadingComponent;
  }

  if (!isAuthenticated) {
    return <Navigate to={redirectPath} state={{ from: location }} replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }

  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  redirectPath: PropTypes.string,
  role: PropTypes.string,
  requiredRole: PropTypes.string,
  loadingComponent: PropTypes.node,
  isLoading: PropTypes.bool,
};

export default ProtectedRoute;