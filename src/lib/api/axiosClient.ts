import axios from 'axios';

// Configuration de base de l'instance Axios
const axiosClient = axios.create({
    // En développement, pointe vers ton backend local. 
    // En production, on utilisera une variable d'environnement.
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Intercepteur de requêtes : Injection du Token JWT
axiosClient.interceptors.request.use((config) => {
    // On s'assure d'être côté client (navigateur) avant d'accéder au localStorage
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('access_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

// Intercepteur de réponses : Gestion de la Session Unique (401)
axiosClient.interceptors.response.use(
    (response) => response,
    (error) => {
        // Si le serveur renvoie 401, le jeton est expiré ou remplacé par une session sur un autre appareil
        if (error.response && error.response.status === 401) {
            if (typeof window !== 'undefined') {
                // Purge des données de session locales
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');

                // Redirection forcée vers la page de login avec un paramètre d'erreur
                // pour informer l'utilisateur de la déconnexion
                window.location.href = '/login?error=session_expired';
            }
        }
        return Promise.reject(error);
    }
);

export default axiosClient;