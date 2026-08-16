export interface User {
    id: number;
    email: string;
    username: string;
    role?: string;
    is_premium: boolean | string; // Gère le format booléen ou texte renvoyé par l'API
    premium_until: string | null;
}

export interface Concours {
    id: number;
    nom: string;
    description?: string;
}

export interface Annee {
    id: number;
    valeur: number;
}

export interface Epreuve {
    id: number;
    concours: number;
    annee: number;
    titre: string;
    sujet_pdf_url: string | null;     // Retour au nom exact du Swagger
    corrige_pdf_url: string | null;   // Retour au nom exact du Swagger
    corrige_video_hls_id: string | null;
    is_video_processed: boolean;
    is_premium_unlocked: boolean;
}