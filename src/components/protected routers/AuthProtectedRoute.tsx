
import React, { useContext } from 'react';
import { Navigate } from 'react-router';
import { TokenContext } from '../context/TokenContext';

export default function AuthProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {

  const context = useContext(TokenContext);

  if (!context) return null;

  const { token } = context;

  if (token) {
    return <Navigate to="/feed" replace />;
  }

  return <>{children}</>;
}
