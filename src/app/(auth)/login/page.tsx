"use client";

import { useState } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import axiosClient from '@/lib/api/axiosClient';
import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await axiosClient.post('/auth/login/', { email, password });
            await login(response.data.access, response.data.refresh);
            window.location.href = '/';
        } catch (err: any) {
            if (err.response?.status === 401) {
                setError('Identifiants incorrects.');
            } else {
                setError('Erreur de connexion au serveur.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-white">

            {/* PANNEAU GAUCHE : Décoration claire et sobre (Desktop) */}
            <div className="hidden lg:flex lg:w-1/2 bg-slate-50 border-r border-slate-200 flex-col justify-center px-16 relative">
                <Link href="/" className="mb-10">
                    <Image src="/logo.svg" alt="Logo LS Prep" width={120} height={32} className="h-8 w-auto" priority />
                </Link>

                <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
                    Bon retour.
                </h1>
                <p className="text-slate-500 text-lg max-w-sm">
                    Connectez-vous pour reprendre vos révisions et accéder à vos ressources.
                </p>

                {/* Icône académique minimaliste */}
                <div className="mt-12 text-blue-100">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-48 h-48">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                    </svg>
                </div>
            </div>

            {/* PANNEAU DROIT : Formulaire centré */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
                <div className="w-full max-w-sm">

                    {/* Logo Mobile */}
                    <div className="lg:hidden mb-10 text-center flex justify-center">
                        <Link href="/">
                            <Image src="/logo.svg" alt="Logo LS Prep" width={120} height={32} className="h-8 w-auto" priority />
                        </Link>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Connexion
                    </h2>
                    <p className="mt-2 text-sm text-slate-500 mb-8">
                        Pas encore de compte ?{' '}
                        <Link href="/register" className="font-semibold text-blue-600 hover:underline">
                            S'inscrire
                        </Link>
                    </p>

                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md mb-6">
                            <p className="text-sm text-red-700 font-medium">{error}</p>
                        </div>
                    )}

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                Adresse e-mail
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="block w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all sm:text-sm"
                                placeholder="etudiant@exemple.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-1.5">
                                Mot de passe
                            </label>
                            <input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="block w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all sm:text-sm"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`mt-4 w-full flex justify-center items-center py-3 px-4 rounded-lg text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors ${isLoading ? 'opacity-70 cursor-not-allowed' : ''
                                }`}
                        >
                            {isLoading ? 'Chargement...' : 'Se connecter'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}