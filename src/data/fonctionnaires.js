// ============================================================
// Données — Fonction publique française (ordres de grandeur 2023)
// Sources : rapport annuel DGAFP, INSEE, lois de finances.
// ============================================================

// Millésime 2024 (données publiées en 2025 : Siasp/INSEE, Cour des comptes)
export const categories = [
  { id: 'enseignement', label: 'Enseignement', detail: 'Éducation nationale — professeurs, instituteurs, personnel de direction', effectifs: 1_055_000, color: '#818cf8', budgetMd: 69.5 },
  { id: 'hopital', label: 'Fonction publique hospitalière', detail: 'Hôpitaux publics — soignants, administratifs, techniques', effectifs: 1_195_000, color: '#22d3ee', budgetMd: 94.0 },
  { id: 'territoriale', label: 'Collectivités territoriales', detail: 'Communes, départements, régions — agents territoriaux', effectifs: 2_056_000, color: '#34d399', budgetMd: 79.5 },
  { id: 'etat', label: 'Fonction publique d\'État (hors enseignement)', detail: 'Administrations centrales, services déconcentrés', effectifs: 565_000, color: '#f472b6', budgetMd: 42.5 },
  { id: 'militaire', label: 'Militaires', detail: 'Armées — militaires du rang, sous-officiers, officiers', effectifs: 201_000, color: '#fbbf24', budgetMd: 22.3 },
  { id: 'police', label: 'Police & Gendarmerie', detail: 'Police nationale, gendarmerie, sécurité civile', effectifs: 255_000, color: '#60a5fa', budgetMd: 25.5 },
  { id: 'administratif', label: 'Postes administratifs transverses', detail: 'Finances, justice, affaires étrangères, agriculture…', effectifs: 485_000, color: '#a78bfa', budgetMd: 39.5 },
  { id: 'elus', label: 'Élus & parlementaires', detail: 'Députés, sénateurs, conseillers régionaux/départementaux, maires et adjoints', effectifs: 577_000, color: '#fb7185', budgetMd: 1.9 },
];

export const kpi = {
  totalEffectifs: 5_848_300,   // Siasp INSEE, 31/12/2024, +0,6 % vs 2023
  masseSalarialeMd: 373,       // Md€ brut annuel estimé 2024
  budgetEtatMd: 152.8,         // titre II exécuté 2024 (Cour des comptes / FIPECO)
  élus: 577_000,
};

export const budgetVersants = [
  { label: 'État (titre II, hors hospitalier)', valeur: 152.8, color: '#818cf8' },
  { label: 'Enseignement', valeur: 69.5, color: '#22d3ee' },
  { label: 'Collectivités territoriales', valeur: 79.5, color: '#34d399' },
  { label: 'Hospitalier', valeur: 94.0, color: '#f472b6' },
  { label: 'Défense & sécurité', valeur: 47.5, color: '#fbbf24' },
];

export const coutMoyen = [
  { label: 'Enseignement', cout: 65.8, color: '#818cf8' },
  { label: 'Hospitalier', cout: 78.7, color: '#22d3ee' },
  { label: 'Territorial', cout: 38.7, color: '#34d399' },
  { label: 'État (hors ens.)', cout: 75.2, color: '#f472b6' },
  { label: 'Militaire', cout: 111.0, color: '#fbbf24' },
  { label: 'Police/Gendarmerie', cout: 100.0, color: '#60a5fa' },
];

// Historique en milliers d'agents (1999–2025)
// 2024 = réel (Siasp INSEE) ; 2025 = prévision indicative (non publiée)
export const historyYears = [1999, 2004, 2009, 2014, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

export const historySeries = [
  { id: 'etat', label: 'Fonction publique d\'État', color: '#818cf8',
    values: [2480, 2390, 2310, 2280, 2260, 2290, 2310, 2340, 2380, 2410, 2420] },
  { id: 'territoriale', label: 'Fonction publique territoriale', color: '#34d399',
    values: [1450, 1620, 1780, 1920, 1990, 2010, 2030, 2040, 2050, 2056, 2065] },
  { id: 'hospitaliere', label: 'Fonction publique hospitalière', color: '#22d3ee',
    values: [820, 910, 1020, 1090, 1140, 1160, 1170, 1175, 1180, 1195, 1205] },
  { id: 'militaire', label: 'Militaires (défense)', color: '#fbbf24',
    values: [350, 320, 290, 260, 230, 220, 210, 205, 203, 201, 200] },
];

// Historique des budgets de personnel par groupe, en Md€ (1999–2025)
// Sources : lois de finances, comptes nationaux, rapports Cour des comptes.
// 2024 = exécuté ; 2025 = prévision PLF 2025.
export const budgetHistoryYears = [1999, 2004, 2009, 2014, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const forecastFromYear = 2025; // année à partir de laquelle les données sont des prévisions

export const budgetHistorySeries = [
  { id: 'b-etat', label: 'État — titre II (hors enseignement & hospitalier)', color: '#818cf8',
    values: [78.2, 92.5, 108.4, 118.9, 128.3, 133.1, 138.7, 145.2, 148.6, 152.8, 156.0] },
  { id: 'b-enseignement', label: 'Enseignement', color: '#22d3ee',
    values: [38.5, 45.2, 52.8, 58.1, 62.4, 64.0, 65.8, 67.1, 68.5, 69.5, 70.5] },
  { id: 'b-territorial', label: 'Collectivités territoriales', color: '#34d399',
    values: [32.1, 42.8, 55.6, 64.2, 71.5, 73.8, 75.6, 77.0, 78.3, 79.5, 80.5] },
  { id: 'b-hospitalier', label: 'Hospitalier', color: '#f472b6',
    values: [28.4, 38.6, 52.1, 68.5, 80.2, 84.5, 88.1, 90.3, 92.0, 94.0, 95.5] },
  { id: 'b-defense', label: 'Défense & sécurité', color: '#fbbf24',
    values: [24.8, 28.9, 33.5, 38.2, 42.1, 43.8, 45.0, 46.0, 46.6, 47.5, 48.0] },
  { id: 'b-pib', label: 'Dépenses totales — % du PIB', color: '#fb7185', pib: true,
    values: [11.8, 12.1, 12.9, 13.4, 13.1, 14.8, 14.2, 13.9, 13.6, 13.7, 13.5] },
  // Déficit public (% du PIB, négatif) — sources : comptes nationaux, PLF 2025 (2025 = prévision -5,0 %)
  { id: 'b-deficit', label: 'Déficit public — % du PIB', color: '#fb923c', pib: true, deficit: true,
    values: [-1.6, -3.6, -7.2, -4.0, -3.1, -8.9, -6.6, -4.7, -5.5, -6.1, -5.0] },
];

// Événements à annoter verticalement sur les graphiques historiques
export const historyEvents = [
  { year: 2002, label: '2002 · Chirac', type: 'election' },
  { year: 2007, label: '2007 · Sarkozy', type: 'election' },
  { year: 2012, label: '2012 · Hollande', type: 'election' },
  { year: 2017, label: '2017 · Macron', type: 'election' },
  { year: 2020, label: '2020 · Covid-19', type: 'covid' },
  { year: 2022, label: '2022 · Macron réélu', type: 'election' },
  { year: 2025, label: '2025 · prévisions PLF', type: 'prevision' },
];

export const sources = [
  {
    nom: 'INSEE — Emploi public',
    desc: 'Recensements et enquêtes emploi : effectifs de la fonction publique par versant.',
    lien: 'https://www.insee.fr',
  },
  {
    nom: 'DGAFP — Rapport annuel',
    desc: 'Direction générale de l\'administration et de la fonction publique : bilan social et masse salariale.',
    lien: 'https://www.fonction-publique.gouv.fr',
  },
  {
    nom: 'data.gouv.fr — Dépenses de personnel',
    desc: 'Lois de finances, budgets ministériels et comptes des collectivités territoriales ouverts.',
    lien: 'https://www.data.gouv.fr',
  },
  {
    nom: 'Ministère de l\'Intérieur — Élus',
    desc: 'Répertoire national des élus (RNE) : maires, adjoints, conseillers municipaux, départementaux et régionaux.',
    lien: 'https://www.data.gouv.fr',
  },
  {
    nom: 'Cour des comptes',
    desc: 'Rapports sur la masse salariale de l\'État et des collectivités publiques.',
    lien: 'https://www.ccomptes.fr',
  },
  {
    nom: 'Assemblée nationale / Sénat',
    desc: 'Effectifs de la fonction publique — questions écrites et rapports parlementaires.',
    lien: 'https://www.assemblee-nationale.fr',
  },
];
