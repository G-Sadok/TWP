import axios from 'axios';
// Récupération des variables d'environnement
const API_URL = import.meta.env.VITE_WP_API_URL;
const JWT_TOKEN = import.meta.env.VITE_WP_JWT_TOKEN;

// Debug : vérifier si les variables sont bien chargées
console.log('API_URL:', API_URL);
console.log('JWT_TOKEN:', JWT_TOKEN ? 'Token présent' : 'Token manquant');

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${JWT_TOKEN}`
    }
});