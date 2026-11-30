// ============================================================
// Données — Enseignants (millésime 2024, ordres de grandeur)
// Sources : DEPP (RERS, notes d'information), MEN, Siasp/INSEE,
// grilles indiciaires (salaires nets mensuels indicatifs 2024).
// ============================================================

import { historyYears, forecastFromYear } from './fonctionnaires.js';

export { historyYears, forecastFromYear };

export const kpi = {
  total: 854_000,            // enseignants du public, 2024
  titulairesPct: 85,         // % de fonctionnaires titulaires
  coutMoyenK: 65.8,          // k€ brut / an / enseignant
  salaireDebutantNet: 1_900, // € net mensuel indicatif (certifié / PE)
};

// ---------- Vue agrégée : par cycle ----------
export const cycles = [
  { id: '1er', label: '1er degré — professeurs des écoles, instituteurs', color: '#818cf8', effectifs: 340_000,
    values: [320, 325, 330, 335, 340, 342, 343, 341, 340, 340, 341] },
  { id: '2nd', label: '2nd degré — certifiés, agrégés, PLP…', color: '#22d3ee', effectifs: 408_000,
    values: [380, 395, 405, 400, 410, 412, 411, 410, 409, 408, 407] },
  { id: 'sup', label: 'Enseignement supérieur — MCF, PR…', color: '#f472b6', effectifs: 106_000,
    values: [70, 78, 88, 95, 100, 102, 103, 104, 105, 106, 107] },
];

// ---------- Vue détaillée : disciplines du 2nd degré (2024) ----------
export const groupesDisciplines = {
  'Sciences': '#22d3ee',
  'Lettres & langues': '#818cf8',
  'Sciences humaines': '#f472b6',
  'Arts & sport': '#34d399',
  'Technologies & doc': '#fbbf24',
};

export const disciplines = [
  { label: 'Langues vivantes', groupe: 'Lettres & langues', effectifs: 58_000 },
  { label: 'Lettres modernes', groupe: 'Lettres & langues', effectifs: 52_000 },
  { label: 'Mathématiques', groupe: 'Sciences', effectifs: 45_000 },
  { label: 'Histoire-géographie', groupe: 'Sciences humaines', effectifs: 40_000 },
  { label: 'EPS', groupe: 'Arts & sport', effectifs: 30_000 },
  { label: 'Physique-chimie', groupe: 'Sciences', effectifs: 29_000 },
  { label: 'SVT', groupe: 'Sciences', effectifs: 24_000 },
  { label: 'SES', groupe: 'Sciences humaines', effectifs: 14_000 },
  { label: 'Technologie', groupe: 'Technologies & doc', effectifs: 12_000 },
  { label: 'Philosophie', groupe: 'Sciences humaines', effectifs: 9_000 },
  { label: 'Arts plastiques & musique', groupe: 'Arts & sport', effectifs: 8_000 },
  { label: 'Documentation', groupe: 'Technologies & doc', effectifs: 6_000 },
];

// ---------- Salaires nets mensuels indicatifs 2024 (grilles indiciaires) ----------
// debutant = échelon 1 ; an10 ≈ échelon 6-7 ; an20 ≈ échelon 10-11
export const salaires = [
  { corps: 'Professeur des écoles (1er degré)', debutant: 1900, an10: 2400, an20: 2900, color: '#818cf8' },
  { corps: 'Certifié (2nd degré)', debutant: 1800, an10: 2500, an20: 3100, color: '#22d3ee' },
  { corps: 'Agrégé (2nd degré)', debutant: 2100, an10: 2900, an20: 3600, color: '#34d399' },
  { corps: 'Maître de conférences (supérieur)', debutant: 2400, an10: 3300, an20: 4200, color: '#f472b6' },
  { corps: 'Professeur des universités', debutant: 3200, an10: 4500, an20: 5600, color: '#fbbf24' },
];

// ---------- Sources ----------
export const sources = [
  { nom: 'DEPP — Repères et références statistiques (RERS)', desc: 'Effectifs d\'enseignants par corps, cycle et discipline (édition 2025, données 2024).', lien: 'https://www.education.gouv.fr/reperes-et-references-statistiques-241263' },
  { nom: 'DEPP — Notes d\'information', desc: 'Séries longues par discipline et par corps du 2nd degré.', lien: 'https://www.education.gouv.fr/les-notes-d-information-229' },
  { nom: 'Siasp — INSEE', desc: 'Effectifs de la fonction publique d\'État, ministère de l\'Éducation nationale.', lien: 'https://www.insee.fr' },
  { nom: 'Grilles indiciaires (fonction-publique.gouv.fr)', desc: 'Salaires nets mensuels indicatifs par corps et échelon (2024).', lien: 'https://www.fonction-publique.gouv.fr' },
];
