"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { catalogApi } from '@/lib/api/catalogApi';
import { Annee, Epreuve } from '@/types';

export default function ConcoursDetailPage() {
    const params = useParams();
    const router = useRouter();
    const concoursId = params.concoursId as string;

    const [annees, setAnnees] = useState<Annee[]>([]);
    const [selectedAnneeId, setSelectedAnneeId] = useState<string | null>(null);
    const [epreuves, setEpreuves] = useState<Epreuve[]>([]);

    // États pour les barres de recherche
    const [searchAnneeQuery, setSearchAnneeQuery] = useState('');
    const [searchEpreuveQuery, setSearchEpreuveQuery] = useState('');

    const [isLoadingAnnees, setIsLoadingAnnees] = useState(true);
    const [isLoadingEpreuves, setIsLoadingEpreuves] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // 1. Récupération des années
    useEffect(() => {
        const fetchAnnees = async () => {
            try {
                const data = await catalogApi.getAnneesByConcours(concoursId);
                setAnnees(data);
                if (data.length > 0) {
                    setSelectedAnneeId(data[0].id.toString());
                }
            } catch (err) {
                console.error(err);
                setError("Impossible de charger les années d'examen.");
            } finally {
                setIsLoadingAnnees(false);
            }
        };

        if (concoursId) fetchAnnees();
    }, [concoursId]);

    // 2. Récupération des épreuves
    useEffect(() => {
        const fetchEpreuves = async () => {
            if (!selectedAnneeId) return;

            setIsLoadingEpreuves(true);
            setSearchEpreuveQuery(''); // On réinitialise la recherche d'épreuve en changeant d'année
            try {
                const data = await catalogApi.getEpreuves(concoursId, selectedAnneeId);
                setEpreuves(data);
            } catch (err) {
                console.error(err);
                setError("Impossible de charger les épreuves de cette année.");
            } finally {
                setIsLoadingEpreuves(false);
            }
        };

        fetchEpreuves();
    }, [selectedAnneeId, concoursId]);

    // 🔴 Filtrage des années
    const filteredAnnees = annees.filter((annee) =>
        annee.valeur.toString().includes(searchAnneeQuery.trim())
    );

    // Filtrage des épreuves
    const filteredEpreuves = epreuves.filter((epreuve) =>
        epreuve.titre.toLowerCase().includes(searchEpreuveQuery.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-fade-in pt-4">
            <button
                onClick={() => router.push('/')}
                className="flex items-center text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Retour au catalogue
            </button>

            {error && (
                <div className="p-4 bg-red-50 text-red-700 rounded-lg text-sm font-medium border-l-4 border-red-500 shadow-sm">
                    {error}
                </div>
            )}

            {/* SECTION 1 : Sélection de l'année */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-4">
                    <h2 className="text-xl font-bold text-slate-900">Années disponibles</h2>

                    {/* 🔴 NOUVEAU : Barre de recherche rapide pour les années */}
                    {(annees.length > 5 || searchAnneeQuery !== '') && (
                        <div className="relative w-full sm:max-w-xs">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Taper l'année (ex: 2024)"
                                value={searchAnneeQuery}
                                onChange={(e) => setSearchAnneeQuery(e.target.value)}
                                className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-sm"
                            />
                        </div>
                    )}
                </div>

                {isLoadingAnnees ? (
                    <div className="flex gap-3 overflow-x-auto pb-2">
                        {[1, 2, 3, 4].map((skeleton) => (
                            <div key={skeleton} className="h-10 w-24 bg-slate-100 animate-pulse rounded-full flex-shrink-0 border border-slate-200" />
                        ))}
                    </div>
                ) : filteredAnnees.length === 0 ? (
                    <div className="text-center p-4">
                        <p className="text-sm text-slate-500 font-medium">Aucune année ne correspond à "{searchAnneeQuery}".</p>
                        <button onClick={() => setSearchAnneeQuery('')} className="mt-2 text-blue-600 text-sm font-semibold hover:underline">Effacer</button>
                    </div>
                ) : (
                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {filteredAnnees.map((annee) => {
                            const isSelected = selectedAnneeId === annee.id.toString();
                            return (
                                <button
                                    key={annee.id}
                                    onClick={() => setSelectedAnneeId(annee.id.toString())}
                                    className={`flex-shrink-0 px-6 py-2 text-sm font-bold rounded-full transition-all border ${isSelected
                                            ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                                        }`}
                                >
                                    {annee.valeur}
                                </button>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* SECTION 2 : Liste des épreuves */}
            {selectedAnneeId && (
                <section className="animate-fade-in-up">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                        <div className="flex items-center gap-3">
                            <h2 className="text-xl font-bold text-slate-900">Épreuves</h2>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                                {filteredEpreuves.length} résultat(s)
                            </span>
                        </div>

                        {(epreuves.length > 0 || searchEpreuveQuery !== '') && (
                            <div className="relative w-full sm:max-w-xs">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Chercher une matière..."
                                    value={searchEpreuveQuery}
                                    onChange={(e) => setSearchEpreuveQuery(e.target.value)}
                                    className="block w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all text-sm"
                                />
                            </div>
                        )}
                    </div>

                    {isLoadingEpreuves ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map((skeleton) => (
                                <div key={skeleton} className="h-20 w-full bg-slate-50 border border-slate-100 animate-pulse rounded-xl" />
                            ))}
                        </div>
                    ) : filteredEpreuves.length === 0 ? (
                        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center shadow-sm">
                            <p className="text-sm text-slate-500 font-medium">
                                {searchEpreuveQuery ? `Aucune épreuve ne correspond à "${searchEpreuveQuery}".` : "Aucune épreuve trouvée pour cette année."}
                            </p>
                            {searchEpreuveQuery && (
                                <button onClick={() => setSearchEpreuveQuery('')} className="mt-3 text-blue-600 font-semibold text-sm hover:underline">
                                    Effacer la recherche
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredEpreuves.map((epreuve) => (
                                <Link
                                    key={epreuve.id}
                                    href={`/epreuve/${epreuve.id}`}
                                    className="group flex items-center justify-between bg-white border border-slate-200 p-5 rounded-xl shadow-sm hover:shadow-md hover:border-blue-500 transition-all"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-50 text-slate-600 border border-slate-100 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                                {epreuve.titre}
                                            </h3>
                                            <p className="text-xs text-slate-500 font-medium mt-1">
                                                Sujet, Corrigé & Vidéo
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-slate-300 group-hover:text-blue-600 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>
            )}
        </div>
    );
}