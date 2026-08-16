"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { catalogApi } from '@/lib/api/catalogApi';
import { useAuth } from '@/lib/context/AuthContext';
import { Epreuve } from '@/types';
import HlsPlayer from '@/components/HlsPlayer';

export default function EpreuveDetailPage() {
    const params = useParams();
    const router = useRouter();
    const epreuveId = params.epreuveId as string;
    const { user } = useAuth();

    const [epreuve, setEpreuve] = useState<Epreuve | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [streamUrl, setStreamUrl] = useState<string | null>(null);

    // Gestion du statut premium (plus robuste)
    const isPremiumUser = user?.is_premium === true || String(user?.is_premium).toLowerCase() === 'true';

    useEffect(() => {
        const fetchEpreuve = async () => {
            try {
                const data = await catalogApi.getEpreuveById(epreuveId);
                setEpreuve(data);
            } catch (err) {
                console.error(err);
                setError("Impossible de charger les détails de cette épreuve.");
            } finally {
                setIsLoading(false);
            }
        };

        if (epreuveId) fetchEpreuve();
    }, [epreuveId]);

    // Génération de l'URL sécurisée pour le lecteur
    useEffect(() => {
        if (epreuve && isPremiumUser && epreuve.is_video_processed && epreuve.corrige_video_hls_id) {
            const token = localStorage.getItem('access') || localStorage.getItem('access_token');
            const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';
            setStreamUrl(`${backendUrl}/catalog/epreuves/${epreuve.id}/stream/?token=${token}`);
        }
    }, [epreuve, isPremiumUser]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error || !epreuve) {
        return (
            <div className="p-4 mt-6 bg-red-50 text-red-700 rounded-lg text-sm font-medium border-l-4 border-red-500 shadow-sm">
                {error || "Épreuve introuvable."}
            </div>
        );
    }

    const lienSujet = epreuve.sujet_pdf_url;
    const lienCorrige = epreuve.corrige_pdf_url;

    return (
        <div className="space-y-8 animate-fade-in pt-4">
            {/* Navigation retour sobre */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <button
                    onClick={() => router.back()}
                    className="flex items-center text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors w-fit"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                    Retour à l'année
                </button>
            </div>

            {/* Titre de l'épreuve */}
            <header className="border-b border-slate-200 pb-5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    {epreuve.titre}
                </h1>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* COLONNE GAUCHE (Vidéo - Plus large sur Desktop) */}
                <div className="lg:col-span-2 space-y-6">
                    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                        <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                            <h2 className="font-bold text-slate-900 flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Explication Vidéo
                            </h2>
                            {isPremiumUser && (
                                <span className="text-xs font-bold px-2 py-1 bg-blue-100 text-blue-700 rounded-md">PREMIUM</span>
                            )}
                        </div>

                        <div className="p-1">
                            {!isPremiumUser ? (
                                <div className="bg-slate-50 m-4 rounded-xl p-8 text-center flex flex-col items-center justify-center aspect-video border border-slate-200">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                                    </svg>
                                    <h3 className="font-bold text-slate-900 mb-2">Contenu réservé</h3>
                                    <p className="text-sm text-slate-500 mb-6 max-w-sm">
                                        L'explication vidéo détaillée par nos professeurs nécessite un abonnement.
                                    </p>
                                    <Link href="/premium" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm">
                                        Débloquer l'accès
                                    </Link>
                                </div>
                            ) : !epreuve.is_video_processed ? (
                                <div className="bg-slate-50 m-4 rounded-xl p-8 text-center flex flex-col items-center justify-center aspect-video border border-slate-200">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
                                    <h3 className="font-semibold text-slate-700">Traitement de la vidéo en cours...</h3>
                                    <p className="text-xs text-slate-500 mt-2">Revenez d'ici quelques minutes.</p>
                                </div>
                            ) : streamUrl ? (
                                <HlsPlayer streamUrl={streamUrl} />
                            ) : (
                                <div className="bg-slate-50 m-4 rounded-xl p-8 text-center flex flex-col items-center justify-center aspect-video border border-slate-200">
                                    <p className="text-sm text-slate-500 font-medium">Vidéo non disponible pour cette épreuve.</p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>

                {/* COLONNE DROITE (Documents PDF) */}
                <div className="lg:col-span-1 space-y-6">
                    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
                        <div className="p-5 border-b border-slate-100 bg-slate-50">
                            <h2 className="font-bold text-slate-900 flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Documents PDF
                            </h2>
                        </div>

                        <div className="p-5 space-y-4">

                            {/* Document : SUJET (Gratuit) */}
                            {lienSujet ? (
                                <a
                                    href={lienSujet} target="_blank" rel="noopener noreferrer"
                                    className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-slate-400 hover:bg-slate-50 transition-all group"
                                >
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center mr-3 group-hover:bg-white group-hover:shadow-sm">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">Sujet Officiel</p>
                                            <p className="text-xs text-green-600 font-semibold">Accès libre</p>
                                        </div>
                                    </div>
                                    <span className="text-slate-400 group-hover:text-slate-800">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                                    </span>
                                </a>
                            ) : (
                                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 text-center">
                                    <p className="text-xs text-slate-500 font-medium">Sujet non disponible.</p>
                                </div>
                            )}

                            {/* Document : CORRIGÉ (Premium) */}
                            {!isPremiumUser ? (
                                <div className="flex flex-col p-4 rounded-xl border border-blue-100 bg-blue-50/50">
                                    <div className="flex items-center mb-3">
                                        <div className="w-10 h-10 rounded-lg bg-blue-100/50 text-blue-600 flex items-center justify-center mr-3">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">Corrigé Détaillé</p>
                                            <p className="text-xs text-slate-500 font-medium">Contenu Premium</p>
                                        </div>
                                    </div>
                                    <Link href="/premium" className="text-center w-full py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-blue-600 hover:bg-slate-50 transition-colors shadow-sm">
                                        Débloquer le PDF
                                    </Link>
                                </div>
                            ) : lienCorrige ? (
                                <a
                                    href={lienCorrige} target="_blank" rel="noopener noreferrer"
                                    className="flex items-center justify-between p-4 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100/50 transition-all group shadow-sm"
                                >
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center mr-3 shadow-sm">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-bold text-blue-900 text-sm">Corrigé Détaillé</p>
                                            <p className="text-xs text-blue-600 font-medium">Accès Premium</p>
                                        </div>
                                    </div>
                                    <span className="text-blue-600">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                                    </span>
                                </a>
                            ) : (
                                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 text-center">
                                    <p className="text-xs text-slate-500 font-medium">Corrigé non disponible.</p>
                                </div>
                            )}

                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}