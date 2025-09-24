import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirige l'utilisateur vers la page d'authentification, en gardant en mémoire la page
    // où il voulait aller pour l'y renvoyer après connexion.
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  // Si la route est réservée aux administrateurs et que l'utilisateur n'est pas admin
  if (adminOnly && user?.role !== 'admin') {
    // Redirige vers la page d'accueil (ou une page "accès refusé")
    // On ne veut pas qu'un utilisateur normal puisse accéder aux pages admin.
    // On le redirige simplement vers l'accueil.
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;