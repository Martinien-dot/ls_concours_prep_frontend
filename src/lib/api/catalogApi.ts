import axiosClient from './axiosClient';
import { Concours, Annee, Epreuve } from '../../types';

export const catalogApi = {
    // Récupérer la liste de tous les concours
    getConcours: async (): Promise<Concours[]> => {
        const response = await axiosClient.get<Concours[]>('/catalog/concours/');
        return response.data;
    },

    // Récupérer les années disponibles pour un concours spécifique
    getAnneesByConcours: async (concoursId: string): Promise<Annee[]> => {
        // Appel à la route globale des années
        const response = await axiosClient.get<Annee[]>('/catalog/annees/');
        return response.data;
    },

    // Récupérer les épreuves filtrées par concours et année
    getEpreuves: async (concoursId: string, anneeId: string): Promise<Epreuve[]> => {
        const response = await axiosClient.get<Epreuve[]>(`/catalog/epreuves/?concours=${concoursId}&annee=${anneeId}`);
        return response.data;
    },

    // Récupérer les détails d'une épreuve spécifique (pour afficher les PDF et la vidéo HLS)
    getEpreuveById: async (id: string): Promise<Epreuve> => {
        const response = await axiosClient.get<Epreuve>(`/catalog/epreuves/${id}/`);
        return response.data;
    }
};