"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axiosClient from '@/lib/api/axiosClient';
import Image from 'next/image';

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (formData.password !== formData.confirmPassword) {
            setError("Les mots de passe ne correspondent pas.");
            return;
        }

        if (formData.password.length < 6) {
            setError("Le mot de passe doit faire au moins 6 caractères.");
            return;
        }

        setIsLoading(true);

        try {
            await axiosClient.post('/auth/register/', {
                username: formData.username,
                email: formData.email,
                password: formData.password
            });

            setSuccess(true);
            setTimeout(() => router.push('/login'), 2000);
        } catch (err: any) {
            setError(err.response?.data ? Object.values(err.response.data).flat().join(' ') : "Erreur de connexion.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-white">

            {/* PANNEAU GAUCHE : Identique à la page de connexion */}
            <div className="hidden lg:flex lg:w-1/2 bg-slate-50 border-r border-slate-200 flex-col justify-center px-16 relative">
                <Link href="/" className="mb-10">
                    <Image src="/logo.svg" alt="Logo LS Prep" width={120} height={32} className="h-8 w-auto" priority />
                </Link>

                <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
                    Préparez l'avenir.
                </h1>
                <p className="text-slate-500 text-lg max-w-sm">
                    Créez votre compte pour accéder aux annales et aux corrections détaillées.
                </p>

                {/* Icône académique minimaliste */}
                <div className="mt-12 text-blue-100">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-48 h-48">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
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
                        Inscription
                    </h2>
                    <p className="mt-2 text-sm text-slate-500 mb-8">
                        Déjà inscrit ?{' '}
                        <Link href="/login" className="font-semibold text-blue-600 hover:underline">
                            Se connecter
                        </Link>
                    </p>

                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md mb-6">
                            <p className="text-sm text-red-700 font-medium">{error}</p>
                        </div>
                    )}
                    {success && (
                        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-md mb-6">
                            <p className="text-sm text-green-700 font-medium">Compte créé ! Redirection...</p>
                        </div>
                    )}

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="username">
                                Nom d'utilisateur
                            </label>
                            <input
                                id="username" name="username" type="text" required
                                value={formData.username} onChange={handleChange}
                                className="block w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all sm:text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="email">
                                Adresse e-mail
                            </label>
                            <input
                                id="email" name="email" type="email" required
                                value={formData.email} onChange={handleChange}
                                className="block w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all sm:text-sm"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="password">
                                    Mot de passe
                                </label>
                                <input
                                    id="password" name="password" type="password" required
                                    value={formData.password} onChange={handleChange}
                                    className="block w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all sm:text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="confirmPassword">
                                    Confirmer
                                </label>
                                <input
                                    id="confirmPassword" name="confirmPassword" type="password" required
                                    value={formData.confirmPassword} onChange={handleChange}
                                    className="block w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all sm:text-sm"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading || success}
                            className={`mt-6 w-full flex justify-center items-center py-3 px-4 rounded-lg text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-colors ${(isLoading || success) ? 'opacity-70 cursor-not-allowed' : ''
                                }`}
                        >
                            {isLoading ? 'Création...' : "S'inscrire"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}