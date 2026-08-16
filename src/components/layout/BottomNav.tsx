"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/context/AuthContext';

export default function BottomNav() {
    const pathname = usePathname();
    const { user } = useAuth();

    // Icônes de navigation
    const navItems = [
        { name: 'Concours', path: '/', icon: '📚' },
        { name: 'Premium', path: '/premium', icon: '⭐' },
        { name: user ? 'Profil' : 'Connexion', path: user ? '/profil' : '/login', icon: '👤' },
    ];

    return (
        <nav className="sm:hidden fixed bottom-0 w-full bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.05)] z-50 pb-safe">
            <div className="flex justify-around items-center h-16">
                {navItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${isActive ? 'text-blue-600' : 'text-slate-500 hover:text-blue-500'
                                }`}
                        >
                            <span className={`text-xl ${isActive ? 'opacity-100' : 'opacity-70 grayscale'}`}>
                                {item.icon}
                            </span>
                            <span className={`text-[10px] font-semibold ${isActive ? 'text-blue-600' : 'text-slate-500'}`}>
                                {item.name}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}