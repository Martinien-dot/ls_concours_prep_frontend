"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { catalogApi } from '@/lib/api/catalogApi';
import { Concours } from '@/types';

export default function HomePage() {
  const [concoursList, setConcoursList] = useState<Concours[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchConcours = async () => {
      try {
        const data = await catalogApi.getConcours();
        setConcoursList(data);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger le catalogue. Vérifiez votre connexion.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchConcours();
  }, []);

  // 🔴 NOUVEAU : Filtrage en temps réel basé sur la recherche
  const filteredConcours = concoursList.filter((concours) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      concours.nom.toLowerCase().includes(searchLower) ||
      (concours.description && concours.description.toLowerCase().includes(searchLower))
    );
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg shadow-sm">
        <p className="font-bold text-sm">Erreur de connexion</p>
        <p className="text-sm mt-1">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-3 px-4 py-2 bg-red-100 text-red-800 rounded-md text-sm font-semibold hover:bg-red-200 transition-colors"
        >
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-fade-in">

      {/* SECTION HERO : Structurée, sobre et claire */}
      <section className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="text-center lg:text-left max-w-2xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Préparez vos concours avec <span className="text-blue-600">méthode.</span>
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Annales officielles, corrigés détaillés et vidéos explicatives. L'essentiel pour réussir.
          </p>
        </div>

        {/* Icône académique épurée */}
        <div className="hidden lg:flex flex-shrink-0 w-32 h-32 bg-blue-50 rounded-2xl border border-blue-100 items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-14 h-14 text-blue-600">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
          </svg>
        </div>
      </section>

      {/* SECTION CATALOGUE */}
      <section>
        {/* 🔴 NOUVEAU : En-tête du catalogue avec la barre de recherche */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Catalogue</h2>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100">
              {filteredConcours.length} {filteredConcours.length > 1 ? 'résultats' : 'résultat'}
            </span>
          </div>

          {/* Barre de recherche rapide */}
          <div className="relative w-full sm:max-w-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Rechercher un concours..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all sm:text-sm"
            />
          </div>
        </div>

        {/* Grille des concours */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredConcours.length === 0 ? (
            <div className="col-span-full bg-white border border-slate-200 rounded-xl p-10 text-center shadow-sm">
              <p className="text-slate-500 font-medium">Aucun concours ne correspond à "{searchQuery}".</p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 text-blue-600 font-semibold text-sm hover:underline"
              >
                Effacer la recherche
              </button>
            </div>
          ) : (
            filteredConcours.map((concours) => (
              <Link
                key={concours.id}
                href={`/concours/${concours.id}`}
                className="group flex flex-col bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-blue-500 transition-all"
              >
                {/* En-tête de la carte */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  </div>

                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-300 group-hover:text-blue-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>

                {/* Corps de la carte */}
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {concours.nom}
                  </h3>
                  {concours.description && (
                    <p className="text-sm text-slate-500 mt-2 line-clamp-2">
                      {concours.description}
                    </p>
                  )}
                </div>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
}