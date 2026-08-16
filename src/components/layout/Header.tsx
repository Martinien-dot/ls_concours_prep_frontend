"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/lib/context/AuthContext';

export default function Header() {
    const { user, logout } = useAuth();

    return (
        <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center">
                    <Image src="/logo.svg" alt="Logo LS Prep" width={110} height={36} className="h-7 w-auto sm:h-8" priority />
                </Link>

                {/* Navigation Desktop */}
                <nav className="hidden sm:flex items-center space-x-6">
                    <Link href="/" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                        Concours
                    </Link>
                    <Link href="/premium" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                        Premium
                    </Link>

                    {user ? (
                        <div className="flex items-center space-x-4 border-l border-slate-200 pl-4 ml-2">
                            <span className="text-sm font-semibold text-blue-600">{user.username || 'Étudiant'}</span>
                            <button onClick={logout} className="text-sm font-medium text-slate-500 hover:text-red-600 transition-colors">
                                Déconnexion
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center space-x-3 border-l border-slate-200 pl-4 ml-2">
                            <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                                Connexion
                            </Link>
                            <Link href="/register" className="text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors shadow-sm">
                                S'inscrire
                            </Link>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
}