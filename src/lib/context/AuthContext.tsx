"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axiosClient from '../api/axiosClient';
import { User } from '../../types';

// Définition de la structure de notre contexte
interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (access: string, refresh: string) => Promise<void>;
    logout: () => void;
    checkAuth: () => Promise<void>;
}

// Initialisation du contexte
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    // Fonction pour récupérer le profil de l'utilisateur depuis l'API Django
    const checkAuth = async () => {
        try {
            // Assure-toi que ton backend Django a bien cette route pour renvoyer le profil de l'utilisateur connecté
            const response = await axiosClient.get<User>('/auth/me/'); setUser(response.data);
        } catch (error) {
            console.error("Erreur d'authentification", error);
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    };

    // Au chargement initial de l'application, on vérifie si un token existe
    useEffect(() => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
        if (token) {
            checkAuth();
        } else {
            setIsLoading(false);
        }
    }, []);

    // Fonction de connexion (sera appelée depuis LoginPage)
    const login = async (access: string, refresh: string) => {
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);
        await checkAuth(); // On met à jour l'état de l'utilisateur immédiatement après la connexion
    };

    // Fonction de déconnexion
    const logout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        setUser(null);
        window.location.href = '/login'; // Redirection propre
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout, checkAuth }}>
            {children}
        </AuthContext.Provider>
    );
};

// Hook personnalisé pour consommer le contexte facilement n'importe où
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth doit être utilisé à l'intérieur d'un AuthProvider");
    }
    return context;
};