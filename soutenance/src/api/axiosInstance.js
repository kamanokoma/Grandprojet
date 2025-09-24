import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Intercepteur pour ajouter le token à chaque requête
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer l'expiration du token et le rafraîchir
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Si le token a expiré (erreur 401) et qu'on n'a pas déjà réessayé
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        try {
          // Demander de nouveaux tokens
          const res = await axios.post('http://localhost:5000/api/users/refresh', { refreshToken });
          const { accessToken, refreshToken: newRefreshToken } = res.data;

          // Mettre à jour le localStorage
          localStorage.setItem('accessToken', accessToken);
          localStorage.setItem('refreshToken', newRefreshToken);

          // Mettre à jour l'en-tête pour la requête originale et les futures requêtes
          axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
          originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;

          // Réessayer la requête originale avec le nouveau token
          return axiosInstance(originalRequest);
        } catch (refreshError) {
          // Si le refresh token est aussi expiré ou invalide, déconnecter l'utilisateur
          console.error('Impossible de rafraîchir le token:', refreshError);
          // Redirigez l'utilisateur vers la page de connexion
          window.location.href = '/auth';
        }
      } else {
        // Redirigez l'utilisateur vers la page de connexion si aucun refresh token n'est disponible
        window.location.href = '/auth';
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
