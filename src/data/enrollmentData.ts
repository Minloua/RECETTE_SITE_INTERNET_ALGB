export const DEFAULT_GOOGLE_SCRIPT_URL = '';

export interface GeoCountryData {
  label: string;
  villes: Record<string, string[]>;
}

export const GEO_DATA: Record<string, GeoCountryData> = {
  ci: {
    label: "Côte d'Ivoire",
    villes: {
      Abidjan: [
        'Cocody',
        'Plateau',
        'Marcory',
        'Yopougon',
        'Treichville',
        'Koumassi',
        'Port-Bouët',
        'Abobo',
        'Adjamé',
        'Attécoubé',
        'Bingerville',
        'Songon',
        'Anyama',
      ],
      Yamoussoukro: ['Centre-ville', 'Habitat', 'Morofé', 'N’Zuessy'],
      Bouaké: ['Commerce', 'Kennedy', 'Air France', 'Koko'],
      'San-Pedro': ['Bardo', 'Séwéké', 'Cité'],
      Daloa: ['Lobia', 'Tazibouo', 'Commerce'],
      Korhogo: ['Koko', 'Sinistré', 'Soba'],
    },
  },
  fr: {
    label: 'France',
    villes: {
      Paris: ['Paris Centre', 'La Défense', 'Saint-Denis', 'Boulogne-Billancourt'],
      Lyon: ['Part-Dieu', 'Confluence', 'Villeurbanne'],
      Marseille: ['Centre', 'Prado', 'Euroméditerranée'],
      Toulouse: ['Capitole', 'Blagnac'],
      Bordeaux: ['Mériadeck', 'Chartrons'],
    },
  },
  sn: {
    label: 'Sénégal',
    villes: {
      Dakar: ['Plateau', 'Almadies', 'Mermoz', 'Sacré-Cœur'],
      Thiès: ['Centre-ville', 'Hersent'],
    },
  },
  ca: {
    label: 'Canada',
    villes: {
      Montréal: ['Ville-Marie', 'Plateau-Mont-Royal', 'Laval'],
      Ottawa: ['Centre-ville', 'Gatineau'],
      Toronto: ['Downtown', 'North York'],
    },
  },
  us: {
    label: 'États-Unis',
    villes: {
      'New York': ['Manhattan', 'Brooklyn'],
      Washington: ['DC Metro', 'Silver Spring'],
    },
  },
  ma: {
    label: 'Maroc',
    villes: {
      Casablanca: ['Maârif', 'Anfa', 'Sidi Maârouf'],
      Rabat: ['Agdal', 'Hay Riad'],
    },
  },
  be: {
    label: 'Belgique',
    villes: {
      Bruxelles: ['Ixelles', 'Etterbeek', 'Centre'],
      Liège: ['Outremeuse', 'Guillemins'],
    },
  },
  autre: {
    label: 'Autre pays',
    villes: {},
  },
};

export const STUDY_LEVELS: string[] = [
  'Baccalauréat',
  'BTS / DUT / Licence',
  'Maîtrise / Master',
  'Master',
  'Ingénieur / Grande École',
  'Doctorat / PhD',
  'Certificat Professionnel',
];

export const SECTEURS_ACTIVITE: string[] = [
  'Technologie, Numérique & IA',
  'Banque, Finance & Assurance',
  'BTP, Génie Civil & Infrastructures',
  'Santé, Médecine & Pharmacie',
  'Droit, Magistrature & Conseil',
  'Énergie, Mines & Pétrole',
  'Administration Publique & Diplomatie',
  'Agro-industrie & Environnement',
  'Enseignement Supérieur & Recherche',
  'Télécommunications & Médias',
  'Transport, Logistique & Commerce',
];

export const SITUATIONS_PRO: string[] = [
  'Cadre / Salarié du secteur privé',
  'Dirigeant / Chef d’entreprise',
  'Fonctionnaire / Cadre de l’Administration',
  'Profession libérale (Médecin, Avocat, Architecte...)',
  'Consultant indépendant / Expert',
  'Enseignant-Chercheur / Universitaire',
  'Doctorant / Étudiant en spécialisation',
  'Retraité actif / Doyen Conseil',
];

export const DOMAINES_FORMATION: string[] = [
  'Génie Logiciel, Systèmes d’Information & IA',
  'Finance, Audit, Comptabilité & Contrôle de Gestion',
  'Génie Civil, BTP & Architecture',
  'Médecine, Santé Publique & Sciences Pharmaceutiques',
  'Droit des Affaires, Droit Public & Relations Internationales',
  'Économie, Statistiques & Planification (ENSEA / INP-HB)',
  'Management, Stratégie & Entrepreneuriat',
  'Génie Électrique, Énergies & Télécommunications',
  'Agronomie, Eaux & Forêts',
  'autre_formation',
];

export const DOMAINES_COMPETENCES: string[] = [
  'Gestion de projets',
  'Informatique / IA',
  'Finance & Audit',
  'Ingénierie & BTP',
  'Droit & Conformité',
  'Santé & Gestion hospitalière',
  'Leadership & Gouvernance',
  'Stratégie & Développement commercial',
  'Formation & Pédagogie',
];

export const NIVEAUX_MAITRISE: string[] = [
  'Intermédiaire',
  'Confirmé',
  'Senior / Expert',
  'Directeur / Référent international',
];

export const ANNEES_EXPERIENCE: string[] = [
  'Moins de 2 ans',
  '2 à 5 ans',
  '5 à 10 ans',
  '10 à 20 ans',
  'Plus de 20 ans',
];

export const CERTIFICATIONS_LIST: string[] = [
  'PMP / PRINCE2',
  'CFA / CPA / DEC',
  'AWS / Azure / Google Cloud',
  'ISO 9001 / HSE',
  'CAPA / Barreau',
  'DES Médecine / Spécialité',
  'Scrum / Agile',
];

export const DISPONIBILITES_LIST: string[] = [
  'Mentorat',
  'Consultances',
  'Recrutement de jeunes diplômés',
  'Conférences & Panels au LGB',
  'Soutien aux bourses & projets',
];
