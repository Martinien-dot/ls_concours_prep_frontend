"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/context/AuthContext';
import axiosClient from '@/lib/api/axiosClient';

export default function PremiumPage() {
    const { user, checkAuth } = useAuth();
    const [code, setCode] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    // Gérer la soumission du code
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!code.trim()) return;

        setError('');
        setIsLoading(true);

        try {
            // Appel à la route d'activation de ton backend Django
            await axiosClient.post('/premium/activate/', { code: code.trim() });

            // On rafraîchit le profil utilisateur pour mettre à jour is_premium et la date d'expiration
            await checkAuth();
            setSuccess(true);
        } catch (err: any) {
            setError(
                err.response?.data?.detail ||
                err.response?.data?.error ||
                "Code invalide, expiré ou déjà utilisé. Veuillez vérifier votre saisie."
            );
        } finally {
            setIsLoading(false);
        }
    };

    // 1. Si l'utilisateur n'est pas connecté
    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center animate-fade-in">
                <span className="text-5xl mb-4">👤</span>
                <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Connexion requise</h1>
                <p className="text-gray-600 mb-6 max-w-sm">
                    Vous devez être connecté à votre compte étudiant pour activer un code Premium.
                </p>
                <Link
                    href="/login"
                    className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors shadow-md"
                >
                    Se connecter
                </Link>
            </div>
        );
    }

    // 2. Si l'utilisateur est déjà Premium (Affichage du décompte)
    if (user.is_premium) {
        const expirationDate = user.premium_until
            ? new Date(user.premium_until).toLocaleDateString('fr-FR', {
                day: 'numeric', month: 'long', year: 'numeric'
            })
            : 'Date indéterminée';

        return (
            <div className="p-4 sm:p-6 max-w-lg mx-auto animate-fade-in mt-8">
                <div className="bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl p-1 shadow-lg">
                    <div className="bg-white rounded-xl p-6 sm:p-8 text-center h-full">
                        <span className="text-5xl mb-4 block">⭐</span>
                        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Statut Premium Actif</h1>
                        <p className="text-gray-600 mb-6">
                            Vous avez un accès illimité à tous les corrigés PDF et vidéos explicatives.
                        </p>

                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                            <p className="text-sm text-amber-800 font-medium">Votre accès est valable jusqu'au :</p>
                            <p className="text-xl font-bold text-amber-900 mt-1">{expirationDate}</p>
                        </div>

                        <Link
                            href="/"
                            className="inline-block w-full bg-amber-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-600 transition-colors shadow-sm"
                        >
                            Explorer le catalogue
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // 3. Formulaire de saisie du code pour les utilisateurs standards
    return (
        <div className="p-4 sm:p-6 max-w-md mx-auto space-y-6 animate-fade-in mt-4 sm:mt-8">
            <div className="text-center space-y-2">
                <span className="text-4xl">🚀</span>
                <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                    Passez en Premium
                </h1>
                <p className="text-sm text-gray-500">
                    Entrez le code d'activation reçu par Mobile Money pour débloquer 30 jours d'accès complet.
                </p>
            </div>

            {success ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center space-y-4">
                    <span className="text-4xl">✅</span>
                    <div>
                        <h3 className="font-bold text-green-900 text-lg">Félicitations !</h3>
                        <p className="text-sm text-green-700 mt-1">
                            Votre compte est maintenant Premium pour les 30 prochains jours.
                        </p>
                    </div>
                    <Link
                        href="/"
                        className="block w-full bg-green-600 text-white px-4 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors"
                    >
                        Commencer à réviser
                    </Link>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm space-y-5">
                    {error && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded text-sm text-red-700 font-medium">
                            {error}
                        </div>
                    )}

                    <div>
                        <label htmlFor="code" className="block text-sm font-bold text-gray-700 mb-1">
                            Code d'activation
                        </label>
                        <input
                            id="code"
                            type="text"
                            required
                            value={code}
                            onChange={(e) => setCode(e.target.value.toUpperCase())}
                            placeholder="Ex: TMONEY-A1B2C3D4"
                            className="w-full rounded-lg border-gray-300 border p-3 text-gray-900 focus:border-amber-500 focus:ring-amber-500 font-mono text-center text-lg tracking-widest uppercase transition-shadow"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || code.length < 5}
                        className="w-full flex justify-center items-center rounded-lg bg-amber-500 py-3.5 px-4 text-sm font-bold text-white hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                        {isLoading ? (
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        ) : (
                            'Activer mon code'
                        )}
                    </button>

                    <p className="text-xs text-center text-gray-400 mt-3">
                        En activant ce code, vous acceptez nos conditions générales d'utilisation.
                    </p>
                </form>
            )}
        </div>
    );
}