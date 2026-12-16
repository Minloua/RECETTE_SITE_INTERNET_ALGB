export type PaymentType = 'DROIT_ADHESION' | 'COTISATION_MENSUELLE' | 'DON_PROJET' | 'AUTRE';
export type PaymentStatus = 'PAYE' | 'EN_ATTENTE' | 'ANNULE' | 'REJETE';
export type PaymentMethod =
  | 'WAVE'
  | 'ORANGE_MONEY'
  | 'MTN_MOMO'
  | 'MOOV_MONEY'
  | 'CARTE_BANCAIRE'
  | 'VIREMENT'
  | 'ESPECES';

export interface AlumniMember {
  id: string;
  firstName: string;
  lastName: string;
  nickname?: string;
  promotionYear: number;
  promotionName: string;
  bacSeries: string;
  studyLevel?: string;
  profession: string;
  currentRole: string;
  company: string;
  sector: string;
  situation?: string;
  city: string;
  commune?: string;
  country: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  linkedin?: string;
  isMentor: boolean;
  isRegistered: boolean;
  membershipStatus: 'A_JOUR' | 'EN_ATTENTE' | 'EXPIRE';
  membershipCardId: string;
  avatarUrl?: string;
  bio: string;
  mainFormation?: string;
  skills: string[];
  skillLevel?: string;
  experienceYears?: string;
  certifications?: string[];
  services?: string;
  availabilities?: string[];
  bdrRegistered?: boolean;
  shareContactsConsent?: boolean;
  observations?: string;
  enrollmentDate?: string;
  enrollmentStatus?: 'VALIDE' | 'EN_ATTENTE' | 'REJETE';
  isRep: boolean;
  privacy: {
    showEmail: boolean;
    showPhone: boolean;
    allowMentorshipRequests: boolean;
  };
}

export interface Promotion {
  year: number;
  name: string;
  motto: string;
  delegateName: string;
  delegateContact: string;
  registeredMembers: number;
  nextReunionDate?: string;
  description: string;
}

export interface ProjectContribution {
  id: string;
  contributorName: string;
  promotionYear?: number;
  amount: number;
  currency: string;
  date: string;
  method: 'ORANGE_MONEY' | 'MTN_MOMO' | 'MOOV_MONEY' | 'WAVE' | 'CARTE_BANCAIRE' | 'VIREMENT';
  isAnonymous: boolean;
  message?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  context: string;
  imageUrl: string;
  budgetGoal: number;
  budgetRaised: number;
  contributorsCount: number;
  progressPercentage: number;
  deadline: string;
  scholarsSupported?: {
    count: number;
    cohortLabel: string;
    details: string;
  };
  beforeAfter?: {
    beforeSummary: string;
    afterSummary: string;
  };
  milestones?: Array<{
    label: string;
    date: string;
    status: 'DONE' | 'IN_PROGRESS' | 'UPCOMING';
  }>;
  executionReports: Array<{
    title: string;
    date: string;
    summary: string;
  }>;
  contributions: ProjectContribution[];
}

export interface JobOffer {
  id: string;
  title: string;
  type: 'STAGE' | 'ALTERNANCE' | 'CDI' | 'EXECUTIVE';
  company: string;
  sector: string;
  location: string;
  postedBy: string;
  postedByPromo: number;
  postedDate: string;
  deadline: string;
  description: string;
  requirements: string[];
  contactEmail: string;
  contactPhone?: string;
  applicationUrl?: string;
  applicationSubject?: string;
  applicationDocuments?: string[];
  applicationInstructions?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category:
    | 'ANNONCES'
    | 'EVENEMENTS'
    | 'REUSSITE'
    | 'COMMUNIQUE'
    | 'VIE_AMICALE'
    | 'EXCELLENCE'
    | 'HISTOIRE'
    | 'SOLIDARITE';
  date: string;
  author: string;
  summary: string;
  content: string;
  imageUrl: string;
  isImportant: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  type: 'CONFERENCE' | 'NETWORKING' | 'GALA' | 'RETROUVAILLES' | string;
  date: string;
  time: string;
  location: string;
  city: string;
  summary: string;
  description?: string;
  imageUrl: string;
  attendeesCount: number;
}

export interface MemberTransaction {
  id: string;
  reference: string;
  memberId: string;
  memberName: string;
  promotionYear: number;
  type: PaymentType;
  title: string;
  description?: string;
  monthYears?: string[];
  amount: number;
  currency: string;
  date: string;
  method: PaymentMethod;
  status: PaymentStatus;
  receiptNumber: string;
  validatedBy?: string;
  notes?: string;
}

export interface AssociationSettings {
  associationName: string;
  associationSignature: string;
  associationMessage: string;
  presidentName: string;
  secretaryGeneralName: string;
  treasurerName: string;
  headquartersAddress: string;
  officialEmail: string;
  officialPhone: string;
  droitAdhesionAmount: number;
  cotisationMensuelleAmount: number;
  currency: 'FCFA' | string;
  fiscalYear: number;
  overdueGraceMonths: number;
  orangeMoneyMerchantNumber: string;
  mtnMoMoMerchantNumber: string;
  moovMoneyMerchantNumber: string;
  bankName: string;
  bankRib: string;
  bankIban: string;
  credentialSenderEmail?: string;
  credentialSenderName?: string;
  autoSendCredentialEmail?: boolean;
  credentialAckCopyToAdmin?: boolean;
  googleScriptUrl?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'HISTOIRE' | 'PROMOTIONS' | 'RETROUVAILLES' | 'ACTIONS' | 'CEREMONIES';
  year: string;
  imageUrl: string;
  caption: string;
}

export interface YouTubeVideo {
  id: string;
  youtubeId: string;
  title: string;
  category: 'DOCUMENTAIRE' | 'RETROUVAILLES' | 'PROJETS' | 'TEMOIGNAGES' | 'EXCELLENCE';
  duration: string;
  viewsCount: string;
  publishedDate: string;
  thumbnailUrl: string;
  description: string;
  isFeatured?: boolean;
}

export interface MentorshipRequestRecord {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorRole: string;
  menteeId: string;
  menteeName: string;
  menteePromo: number;
  objective: string;
  status: 'EN_ATTENTE' | 'ACCEPTEE' | 'PLANIFIEE' | 'REFUSEE';
  createdAt: string;
}

export interface JobApplicationRecord {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  contractType: string;
  applicantId: string;
  applicantName: string;
  note: string;
  status: string;
  appliedAt: string;
}

export const MONTHS_2026: Array<{ key: string; short: string; label: string }> = [
  { key: '2026-01', short: 'Jan', label: 'Janvier 2026' },
  { key: '2026-02', short: 'Fév', label: 'Février 2026' },
  { key: '2026-03', short: 'Mar', label: 'Mars 2026' },
  { key: '2026-04', short: 'Avr', label: 'Avril 2026' },
  { key: '2026-05', short: 'Mai', label: 'Mai 2026' },
  { key: '2026-06', short: 'Juin', label: 'Juin 2026' },
  { key: '2026-07', short: 'Juil', label: 'Juillet 2026' },
  { key: '2026-08', short: 'Août', label: 'Août 2026' },
  { key: '2026-09', short: 'Sep', label: 'Septembre 2026' },
  { key: '2026-10', short: 'Oct', label: 'Octobre 2026' },
  { key: '2026-11', short: 'Nov', label: 'Novembre 2026' },
  { key: '2026-12', short: 'Déc', label: 'Décembre 2026' },
];

export const FINANCIAL_CONSTANTS = {
  DROIT_ADHESION: 10000,
  COTISATION_MENSUELLE: 5000,
  CURRENCY: 'FCFA' as const,
  FISCAL_YEAR: 2026,
};

export const INITIAL_SETTINGS: AssociationSettings = {
  associationName: 'Amicale des Anciens Élèves du Lycée de Garçons de Bingerville (ALGB)',
  associationSignature: '« Une histoire, des générations, un même engagement. »',
  associationMessage: 'Fraternité, Excellence & Rayonnement de l’Alma Mater depuis 1903.',
  presidentName: 'Dr. Sébastien Yapi',
  secretaryGeneralName: 'Jean-Luc Bamba',
  treasurerName: 'Idriss Coulibaly',
  headquartersAddress: 'BP 24 Bingerville — Plateau de l’Allée des Palmiers, Côte d’Ivoire',
  officialEmail: 'secretariat@algb-bingerville.ci',
  officialPhone: '+225 27 00 00 00 00',
  droitAdhesionAmount: 10000,
  cotisationMensuelleAmount: 5000,
  currency: 'FCFA',
  fiscalYear: 2026,
  overdueGraceMonths: 2,
  orangeMoneyMerchantNumber: '#144*82*40225#',
  mtnMoMoMerchantNumber: '*133*40225#',
  moovMoneyMerchantNumber: '*155*40225#',
  bankName: 'NSIA Banque Côte d’Ivoire (Agence Plateau)',
  bankRib: 'CI042 01001 012345678901 44',
  bankIban: 'CI93 CI04 2010 0101 2345 6789 0144',
  credentialSenderEmail: 'secretariat@algb-bingerville.ci',
  credentialSenderName: 'Secrétariat Général ALGB',
  autoSendCredentialEmail: true,
  credentialAckCopyToAdmin: true,
  googleScriptUrl: '',
};

export const EXECUTIVE_BOARD: Array<{
  role: string;
  name: string;
  promotion: string;
  mandate: string;
  profession: string;
  status: string;
}> = [
  {
    role: 'Président National',
    name: 'Dr. Sébastien Yapi',
    promotion: 'Promo 1995',
    mandate: '2024 – 2027',
    profession: 'Médecin Chirurgien & Chef de Service — CHU de Treichville',
    status: 'Élu en Assemblée Générale',
  },
  {
    role: 'Vice-Président · Infrastructures & Patrimoine',
    name: 'Jean-Luc Bamba',
    promotion: 'Promo 1988',
    mandate: '2024 – 2027',
    profession: 'Ingénieur des Ponts et Chaussées — Directeur des Grands Travaux',
    status: 'Membre Statutaire Actif',
  },
  {
    role: 'Secrétaire Général',
    name: 'Amadou Touré',
    promotion: 'Promo 2002',
    mandate: '2024 – 2027',
    profession: 'Chief Technology Officer (CTO) — Fintech West Africa',
    status: 'Mandat validé',
  },
  {
    role: 'Trésorier Général',
    name: 'Idriss Coulibaly',
    promotion: 'Promo 1997',
    mandate: '2024 – 2027',
    profession: 'Directeur Financier & Audit — Banque Régionale UEMOA',
    status: 'Habilité Trésorerie',
  },
  {
    role: 'Secrétaire à la Communication & Archives',
    name: 'Maître Moussa Diomandé',
    promotion: 'Promo 1982',
    mandate: '2024 – 2027',
    profession: 'Avocat au Barreau d’Abidjan — Associé Gérant',
    status: 'Conseiller Juridique & Comm',
  },
  {
    role: 'Délégué Diaspora Europe & Amériques',
    name: 'Patrick Drogba',
    promotion: 'Promo 1999',
    mandate: '2024 – 2027',
    profession: 'Principal Cloud Solution Architect — Paris',
    status: 'Représentant Diaspora',
  },
];

export const HISTORIC_TIMELINE: Array<{
  year: string;
  title: string;
  location: string;
  description: string;
}> = [
  {
    year: '1903',
    title: 'Fondation de l’École Primaire Supérieure de Bingerville',
    location: 'Bingerville (Capitale coloniale)',
    description:
      'Sur les hauteurs salubres dominant la lagune Ébrié, l’établissement voit le jour pour former les premiers cadres administratifs, instituteurs et techniciens du territoire.',
  },
  {
    year: '1945 – 1958',
    title: 'Essor du Collège Moderne et de l’Internat d’Excellence',
    location: 'Allée des Palmiers, Bingerville',
    description:
      'L’établissement devient le creuset de l’élite scientifique et littéraire, accueillant des pensionnaires venus de toutes les régions avec une discipline et une camaraderie légendaires.',
  },
  {
    year: '1960 – 1979',
    title: 'Âge d’or des Séries C et D du Lycée de Garçons',
    location: 'Campus Historique de Bingerville',
    description:
      'Érigé en Lycée de Garçons de Bingerville, le LGB rayonne à l’échelle nationale par ses résultats record au Baccalauréat et fournit les futures promotions de l’INP-HB et des grandes écoles.',
  },
  {
    year: '1988 – 2005',
    title: 'Structuration de l’ALGB et Solidarité des Promotions',
    location: 'Abidjan & Bingerville',
    description:
      'Les anciens élèves formalisent l’Amicale (Loi n° 60-315) afin de réhabiliter les dortoirs, doter la bibliothèque scientifique et instaurer le mentorat intergénérationnel.',
  },
  {
    year: '2020 – 2026',
    title: 'Lycée du Futur, Fonds de Bourses & Diaspora Connectée',
    location: 'Bingerville & 28 pays',
    description:
      'Lancement du plan décennal de modernisation numérique, du fonds annuel de bourses d’excellence et de la plateforme unifiée reliant plus de 8 500 anciens élèves dans le monde.',
  },
];

export const INITIAL_MENTORSHIP_TESTIMONIALS: Array<{
  id: string;
  programTrack: string;
  quote: string;
  mentorAvatar: string;
  mentorName: string;
  mentorPromo: string;
  menteeName: string;
  menteePromo: number;
}> = [
  {
    id: 'pair-1',
    programTrack: 'Parcours Tech & Fintech',
    quote:
      'Grâce aux sessions bimensuelles avec Amadou, j’ai structuré mon architecture cloud et décroché mon premier poste d’ingénieur systèmes à Abidjan.',
    mentorAvatar: '/assets/images/mentor_portrait_amadou_1794580775565.jpg',
    mentorName: 'Amadou Touré',
    mentorPromo: 'Promo 2002',
    menteeName: 'Stéphane Kassi',
    menteePromo: 2018,
  },
  {
    id: 'pair-2',
    programTrack: 'Parcours Santé & Recherche',
    quote:
      'Le parrainage du Dr. Yapi m’a permis de préparer sereinement le concours d’internat des hôpitaux tout en participant aux missions médicales de l’Amicale.',
    mentorAvatar: '/assets/images/mentor_portrait_sebastien_1794580775191.jpg',
    mentorName: 'Dr. Sébastien Yapi',
    mentorPromo: 'Promo 1995',
    menteeName: 'Franck Konan',
    menteePromo: 2019,
  },
  {
    id: 'pair-3',
    programTrack: 'Parcours Génie Civil & Finance',
    quote:
      'Nos doyens ouvrent leurs carnets d’adresses sans réserve dès qu’ils sentent la rigueur et l’humilité héritées de Bingerville.',
    mentorAvatar: '/assets/images/mentor_portrait_bamba_1794580775816.jpg',
    mentorName: 'Jean-Luc Bamba',
    mentorPromo: 'Promo 1988',
    menteeName: 'Wilfried Ouattara',
    menteePromo: 2016,
  },
];

export const INITIAL_MAJOR_DONORS: Array<{
  id: string;
  portraitUrl: string;
  name: string;
  circle: string;
  title: string;
  promotionYear: number;
  contributionLabel: string;
}> = [
  {
    id: 'donor-1',
    portraitUrl: '/assets/images/mentor_portrait_bamba_1794580775816.jpg',
    name: 'Jean-Luc Bamba',
    circle: 'Cercle des Bâtisseurs',
    title: 'Ingénieur des Ponts & Chaussées · Parrain Campus',
    promotionYear: 1988,
    contributionLabel: '3 500 000 FCFA',
  },
  {
    id: 'donor-2',
    portraitUrl: '/assets/images/mentor_portrait_sebastien_1794580775191.jpg',
    name: 'Dr. Sébastien Yapi',
    circle: 'Cercle d’Honneur Santé',
    title: 'Chef de Service Chirurgie · CHU de Treichville',
    promotionYear: 1995,
    contributionLabel: '2 200 000 FCFA',
  },
  {
    id: 'donor-3',
    portraitUrl: '/assets/images/mentor_portrait_idriss_1794580775491.jpg',
    name: 'Idriss Coulibaly',
    circle: 'Cercle Bourses d’Excellence',
    title: 'Directeur Financier Régional UEMOA',
    promotionYear: 1997,
    contributionLabel: '1 850 000 FCFA',
  },
  {
    id: 'donor-4',
    portraitUrl: '/assets/images/mentor_portrait_amadou_1794580775565.jpg',
    name: 'Amadou Touré',
    circle: 'Cercle Innovation Numérique',
    title: 'CTO · Fintech West Africa Group',
    promotionYear: 2002,
    contributionLabel: '1 500 000 FCFA',
  },
];

export const INITIAL_MEMBERS: AlumniMember[] = [
  {
    id: 'mem-001',
    firstName: 'Amadou',
    lastName: 'Touré',
    nickname: 'Le Sphinx',
    promotionYear: 2002,
    promotionName: 'Promotion Millénaire',
    bacSeries: 'Série C',
    studyLevel: 'Ingénieur / Grande École',
    profession: 'Directeur Technique (CTO)',
    currentRole: 'Chief Technology Officer',
    company: 'Fintech West Africa Group',
    sector: 'Technologie, Numérique & IA',
    situation: 'Dirigeant / Chef d’entreprise',
    city: 'Abidjan',
    commune: 'Cocody',
    country: "Côte d'Ivoire",
    email: 'amadou.toure@algb-alumni.ci',
    phone: '+225 07 00 00 00 00',
    whatsapp: '+225 07 00 00 00 00',
    linkedin: 'https://linkedin.com',
    isMentor: true,
    isRegistered: true,
    membershipStatus: 'A_JOUR',
    membershipCardId: 'ALGB-2002-0101',
    avatarUrl: '/assets/images/mentor_portrait_amadou_1794580775565.jpg',
    bio: 'Ancien de la série C à Bingerville, passionné par la souveraineté numérique en Afrique de l’Ouest et le mentorat des jeunes ingénieurs.',
    mainFormation: 'Génie Logiciel, Systèmes d’Information & IA',
    skills: ['Architecture Cloud', 'Informatique / IA', 'Leadership & Gouvernance'],
    skillLevel: 'Directeur / Référent international',
    experienceYears: 'Plus de 20 ans',
    certifications: ['AWS / Azure / Google Cloud'],
    services: 'Mentorat carrière tech et orientation grandes écoles.',
    availabilities: ['Mentorat', 'Conférences & Panels au LGB'],
    bdrRegistered: true,
    shareContactsConsent: true,
    enrollmentStatus: 'VALIDE',
    isRep: true,
    privacy: {
      showEmail: true,
      showPhone: true,
      allowMentorshipRequests: true,
    },
  },
  {
    id: 'mem-002',
    firstName: 'Dr. Sébastien',
    lastName: 'Yapi',
    nickname: 'Major Yapi',
    promotionYear: 1995,
    promotionName: 'Promotion Excellence',
    bacSeries: 'Série D',
    studyLevel: 'Doctorat / PhD',
    profession: 'Médecin Chirurgien',
    currentRole: 'Chef de Service Adjoint',
    company: 'CHU de Treichville',
    sector: 'Santé, Médecine & Pharmacie',
    situation: 'Profession libérale (Médecin, Avocat, Architecte...)',
    city: 'Abidjan',
    commune: 'Marcory',
    country: "Côte d'Ivoire",
    email: 'superadmin@algb.ci',
    phone: '+225 07 00 00 00 00',
    whatsapp: '+225 07 00 00 00 00',
    isMentor: true,
    isRegistered: true,
    membershipStatus: 'A_JOUR',
    membershipCardId: 'ALGB-1995-0001',
    avatarUrl: '/assets/images/mentor_portrait_sebastien_1794580775191.jpg',
    bio: 'Président National de l’ALGB. Coordonne les caravanes médicales annuelles au bénéfice des élèves internes et des familles de Bingerville.',
    mainFormation: 'Médecine, Santé Publique & Sciences Pharmaceutiques',
    skills: ['Santé & Gestion hospitalière', 'Leadership & Gouvernance', 'Gestion de projets'],
    skillLevel: 'Directeur / Référent international',
    experienceYears: 'Plus de 20 ans',
    certifications: ['DES Médecine / Spécialité'],
    availabilities: ['Mentorat', 'Soutien aux bourses & projets'],
    bdrRegistered: true,
    shareContactsConsent: true,
    enrollmentStatus: 'VALIDE',
    isRep: false,
    privacy: {
      showEmail: true,
      showPhone: false,
      allowMentorshipRequests: true,
    },
  },
  {
    id: 'mem-003',
    firstName: 'Jean-Luc',
    lastName: 'Bamba',
    nickname: 'Koro Bamba',
    promotionYear: 1988,
    promotionName: 'Promotion Émergence',
    bacSeries: 'Série C',
    studyLevel: 'Ingénieur / Grande École',
    profession: 'Ingénieur des Ponts et Chaussées',
    currentRole: 'Directeur des Grands Travaux',
    company: 'Cabinet d’Ingénierie & BTP Côte d’Ivoire',
    sector: 'BTP, Génie Civil & Infrastructures',
    situation: 'Dirigeant / Chef d’entreprise',
    city: 'Yamoussoukro',
    commune: 'Centre-ville',
    country: "Côte d'Ivoire",
    email: 'admin@algb.ci',
    phone: '+225 05 00 00 00 00',
    whatsapp: '+225 05 00 00 00 00',
    isMentor: true,
    isRegistered: true,
    membershipStatus: 'A_JOUR',
    membershipCardId: 'ALGB-1988-0014',
    avatarUrl: '/assets/images/mentor_portrait_bamba_1794580775816.jpg',
    bio: 'Pilote technique des chantiers de réhabilitation patrimoniale du campus du Lycée de Garçons de Bingerville.',
    mainFormation: 'Génie Civil, BTP & Architecture',
    skills: ['Ingénierie & BTP', 'Gestion de projets', 'Leadership & Gouvernance'],
    skillLevel: 'Directeur / Référent international',
    experienceYears: 'Plus de 20 ans',
    certifications: ['PMP / PRINCE2', 'ISO 9001 / HSE'],
    availabilities: ['Mentorat', 'Consultances'],
    bdrRegistered: true,
    shareContactsConsent: true,
    enrollmentStatus: 'VALIDE',
    isRep: true,
    privacy: {
      showEmail: true,
      showPhone: false,
      allowMentorshipRequests: true,
    },
  },
  {
    id: 'mem-004',
    firstName: 'Maître Moussa',
    lastName: 'Diomandé',
    nickname: 'Le Doyen Juriste',
    promotionYear: 1982,
    promotionName: 'Promotion Fraternité',
    bacSeries: 'Série A',
    studyLevel: 'Master',
    profession: 'Avocat au Barreau',
    currentRole: 'Associé Gérant',
    company: 'Cabinet Diomandé & Associés',
    sector: 'Droit, Magistrature & Conseil',
    situation: 'Profession libérale (Médecin, Avocat, Architecte...)',
    city: 'Abidjan',
    commune: 'Plateau',
    country: "Côte d'Ivoire",
    email: 'comm@algb.ci',
    phone: '+225 01 00 00 00 00',
    isMentor: false,
    isRegistered: true,
    membershipStatus: 'A_JOUR',
    membershipCardId: 'ALGB-1982-0003',
    bio: 'Conseiller juridique de l’Amicale et garant des archives historiques et textes statutaires depuis plus de 15 ans.',
    mainFormation: 'Droit des Affaires, Droit Public & Relations Internationales',
    skills: ['Droit & Conformité', 'Leadership & Gouvernance'],
    skillLevel: 'Directeur / Référent international',
    experienceYears: 'Plus de 20 ans',
    certifications: ['CAPA / Barreau'],
    bdrRegistered: true,
    shareContactsConsent: false,
    enrollmentStatus: 'VALIDE',
    isRep: false,
    privacy: {
      showEmail: true,
      showPhone: false,
      allowMentorshipRequests: false,
    },
  },
  {
    id: 'mem-005',
    firstName: 'Stéphane',
    lastName: 'Kassi',
    nickname: 'Data Boy',
    promotionYear: 2018,
    promotionName: 'Promotion Renaissance',
    bacSeries: 'Série C',
    studyLevel: 'Master',
    profession: 'Data Scientist',
    currentRole: 'Senior Data Scientist',
    company: 'Banque Atlantique / Groupe BCP',
    sector: 'Banque, Finance & Assurance',
    situation: 'Cadre / Salarié du secteur privé',
    city: 'Abidjan',
    commune: 'Cocody',
    country: "Côte d'Ivoire",
    email: 'stephane.kassi@algb-alumni.ci',
    phone: '+225 07 00 00 00 00',
    whatsapp: '+225 07 00 00 00 00',
    isMentor: false,
    isRegistered: true,
    membershipStatus: 'A_JOUR',
    membershipCardId: 'ALGB-2018-0214',
    bio: 'Ancien boursier d’excellence du LGB, engagé dans les ateliers d’initiation au code et à l’intelligence artificielle sur le campus.',
    mainFormation: 'Économie, Statistiques & Planification (ENSEA / INP-HB)',
    skills: ['Informatique / IA', 'Finance & Audit'],
    skillLevel: 'Confirmé',
    experienceYears: '5 à 10 ans',
    availabilities: ['Conférences & Panels au LGB'],
    bdrRegistered: true,
    shareContactsConsent: true,
    enrollmentStatus: 'VALIDE',
    isRep: false,
    privacy: {
      showEmail: true,
      showPhone: true,
      allowMentorshipRequests: true,
    },
  },
  {
    id: 'mem-006',
    firstName: 'Idriss',
    lastName: 'Coulibaly',
    nickname: 'Le Trésorier',
    promotionYear: 1997,
    promotionName: 'Promotion Persévérance',
    bacSeries: 'Série C',
    studyLevel: 'Master',
    profession: 'Directeur Financier',
    currentRole: 'Directeur Financier & Audit',
    company: 'Société Générale Côte d’Ivoire',
    sector: 'Banque, Finance & Assurance',
    situation: 'Cadre / Salarié du secteur privé',
    city: 'Abidjan',
    commune: 'Plateau',
    country: "Côte d'Ivoire",
    email: 'tresorier@algb.ci',
    phone: '+225 07 00 00 00 00',
    whatsapp: '+225 07 00 00 00 00',
    isMentor: true,
    isRegistered: true,
    membershipStatus: 'A_JOUR',
    membershipCardId: 'ALGB-1997-0042',
    avatarUrl: '/assets/images/mentor_portrait_idriss_1794580775491.jpg',
    bio: 'Trésorier Général de l’ALGB. Accompagne les jeunes diplômés vers les métiers de la finance d’entreprise et du contrôle de gestion.',
    mainFormation: 'Finance, Audit, Comptabilité & Contrôle de Gestion',
    skills: ['Finance & Audit', 'Stratégie & Développement commercial', 'Gestion de projets'],
    skillLevel: 'Senior / Expert',
    experienceYears: 'Plus de 20 ans',
    certifications: ['CFA / CPA / DEC'],
    availabilities: ['Mentorat', 'Recrutement de jeunes diplômés'],
    bdrRegistered: true,
    shareContactsConsent: true,
    enrollmentStatus: 'VALIDE',
    isRep: false,
    privacy: {
      showEmail: true,
      showPhone: true,
      allowMentorshipRequests: true,
    },
  },
  {
    id: 'mem-007',
    firstName: 'Patrick',
    lastName: 'Drogba',
    nickname: 'Le Doyen Parisien',
    promotionYear: 1999,
    promotionName: 'Promotion Pionniers Tech',
    bacSeries: 'Série C',
    studyLevel: 'Ingénieur / Grande École',
    profession: 'Architecte Cloud',
    currentRole: 'Principal Cloud Solution Architect',
    company: 'Cabinet Conseil International Paris',
    sector: 'Technologie, Numérique & IA',
    situation: 'Consultant indépendant / Expert',
    city: 'Paris',
    country: 'France',
    email: 'patrick.drogba@algb-diaspora.org',
    phone: '+33 6 00 00 00 00',
    isMentor: true,
    isRegistered: true,
    membershipStatus: 'A_JOUR',
    membershipCardId: 'ALGB-1999-0088',
    bio: 'Coordinateur de la section ALGB Diaspora Europe. Accompagne l’intégration des étudiants ivoiriens dans les écoles d’ingénieurs européennes.',
    mainFormation: 'Génie Logiciel, Systèmes d’Information & IA',
    skills: ['Informatique / IA', 'Gestion de projets'],
    skillLevel: 'Senior / Expert',
    experienceYears: '10 à 20 ans',
    availabilities: ['Mentorat', 'Consultances'],
    bdrRegistered: true,
    shareContactsConsent: false,
    enrollmentStatus: 'VALIDE',
    isRep: true,
    privacy: {
      showEmail: true,
      showPhone: false,
      allowMentorshipRequests: true,
    },
  },
  {
    id: 'mem-008',
    firstName: 'Koffi',
    lastName: 'N’Guessan',
    nickname: 'L’Agronome',
    promotionYear: 2008,
    promotionName: 'Promotion Solidarité',
    bacSeries: 'Série D',
    studyLevel: 'Ingénieur / Grande École',
    profession: 'Directeur Opérations Agro',
    currentRole: 'Responsable Chaîne de Valeur Cacao',
    company: 'Coopérative Agro-Durable',
    sector: 'Agro-industrie & Environnement',
    situation: 'Cadre / Salarié du secteur privé',
    city: 'Dakar',
    country: 'Sénégal',
    email: 'koffi.nguessan@algb-alumni.ci',
    phone: '+221 77 00 00 00 00',
    isMentor: false,
    isRegistered: true,
    membershipStatus: 'EN_ATTENTE',
    membershipCardId: 'ALGB-2008-0155',
    bio: 'Ingénieur agronome formé à l’ESA de Yamoussoukro, actif dans les réseaux ouest-africains.',
    mainFormation: 'Agronomie, Eaux & Forêts',
    skills: ['Gestion de projets', 'Stratégie & Développement commercial'],
    skillLevel: 'Senior / Expert',
    experienceYears: '10 à 20 ans',
    bdrRegistered: true,
    shareContactsConsent: true,
    enrollmentStatus: 'EN_ATTENTE',
    isRep: false,
    privacy: {
      showEmail: true,
      showPhone: false,
      allowMentorshipRequests: false,
    },
  },
];

export const INITIAL_PROMOTIONS: Promotion[] = [
  {
    year: 1982,
    name: 'Promotion Fraternité',
    motto: 'Sagesse, Droit et Fidélité au LGB',
    delegateName: 'Maître Moussa Diomandé',
    delegateContact: 'comm@algb.ci',
    registeredMembers: 42,
    nextReunionDate: '2026-12-12',
    description: 'Parmi les doyens les plus actifs dans le conseil juridique et la préservation des archives centenaires.',
  },
  {
    year: 1988,
    name: 'Promotion Émergence',
    motto: 'Bâtir pour les générations futures',
    delegateName: 'Jean-Luc Bamba',
    delegateContact: 'admin@algb.ci',
    registeredMembers: 68,
    nextReunionDate: '2026-11-28',
    description: 'Promotion marraine du programme de réhabilitation architecturale des bâtiments historiques du campus.',
  },
  {
    year: 1995,
    name: 'Promotion Excellence',
    motto: 'Rigueur scientifique et sens du devoir',
    delegateName: 'Dr. Sébastien Yapi',
    delegateContact: 'superadmin@algb.ci',
    registeredMembers: 84,
    nextReunionDate: '2026-12-05',
    description: 'Initiatrice des journées médicales gratuites et du fonds de modernisation de l’infirmerie du lycée.',
  },
  {
    year: 2002,
    name: 'Promotion Millénaire',
    motto: 'Innovation, Mérite et Solidarité',
    delegateName: 'Amadou Touré',
    delegateContact: 'amadou.toure@algb-alumni.ci',
    registeredMembers: 112,
    nextReunionDate: '2027-01-16',
    description: 'Très engagée dans la digitalisation du lycée, les bourses scientifiques et le mentorat technologique.',
  },
  {
    year: 2018,
    name: 'Promotion Renaissance',
    motto: 'Audace, Tech et Relève',
    delegateName: 'Stéphane Kassi',
    delegateContact: 'stephane.kassi@algb-alumni.ci',
    registeredMembers: 95,
    nextReunionDate: '2027-02-06',
    description: 'Jeune garde dynamique animant les clubs de codage, d’orientation post-bac et d’entrepreneuriat.',
  },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-biblio',
    title: 'Rénovation de la Grande Bibliothèque Scientifique',
    category: 'Infrastructures & Savoir',
    status: 'EN_COURS',
    summary:
      'Modernisation complète de la salle de lecture historique, climatisation solaire, 2 500 ouvrages scientifiques et postes informatiques connectés.',
    context:
      'Construite il y a plus de quarante ans, la bibliothèque du LGB accueille chaque jour plus de 400 élèves internes. Ce chantier redonne aux séries C et D un environnement d’étude aux standards internationaux.',
    imageUrl: '/assets/images/school_library_excellence_1794382830305.jpg',
    budgetGoal: 25000000,
    budgetRaised: 18750000,
    contributorsCount: 142,
    progressPercentage: 75,
    deadline: '2026-12-30',
    beforeAfter: {
      beforeSummary: 'Mobilier vétuste, ventilation insuffisante et fonds documentaire datant des années 1990.',
      afterSummary: '160 places climatisées sur énergie solaire, fonds scientifique actualisé et médiathèque numérique.',
    },
    milestones: [
      { label: 'Étude architecturale & désamiantage toiture', date: 'Juin 2026', status: 'DONE' },
      { label: 'Réfection électrique, solaire & réseau fibre', date: 'Septembre 2026', status: 'DONE' },
      { label: 'Livraison du mobilier & des 2 500 manuels', date: 'Décembre 2026', status: 'IN_PROGRESS' },
    ],
    executionReports: [
      {
        title: 'Procès-verbal de réception gros œuvre',
        date: '2026-09-18',
        summary: 'Validation technique par la Commission Infrastructures (Promo 1988).',
      },
      {
        title: 'Bon de commande manuels mathématiques & physique',
        date: '2026-10-22',
        summary: 'Acquisition de 1 200 ouvrages de référence pour les classes de Terminale.',
      },
    ],
    contributions: [
      {
        id: 'c-101',
        contributorName: 'Jean-Luc Bamba',
        promotionYear: 1988,
        amount: 1500000,
        currency: 'FCFA',
        date: '2026-10-12',
        method: 'VIREMENT',
        isAnonymous: false,
        message: 'Pour que notre bibliothèque demeure le cœur battant du lycée.',
      },
      {
        id: 'c-102',
        contributorName: 'Amadou Touré',
        promotionYear: 2002,
        amount: 500000,
        currency: 'FCFA',
        date: '2026-11-04',
        method: 'WAVE',
        isAnonymous: false,
        message: 'Contribution de la Promotion Millénaire pour l’équipement fibre.',
      },
    ],
  },
  {
    id: 'proj-bourses',
    title: 'Fonds des Bourses d’Excellence & Internat 2026',
    category: 'Bourses & Solidarité',
    status: 'EN_COURS',
    summary:
      'Prise en charge annuelle des frais d’internat, kits scolaires et bourses de mérite pour 25 élèves brillants issus de familles modestes.',
    context:
      'Aucun élève admis au Lycée de Garçons de Bingerville ne doit renoncer à sa scolarité pour des raisons matérielles. Les bourses couvrent l’année complète et incluent un parrainage académique.',
    imageUrl: '/assets/images/bingerville_lycee_campus_1794382827777.jpg',
    budgetGoal: 12000000,
    budgetRaised: 9600000,
    contributorsCount: 98,
    progressPercentage: 80,
    deadline: '2026-12-15',
    scholarsSupported: {
      count: 25,
      cohortLabel: 'Cohorte 2026',
      details: '15 élèves de Terminale C/D et 10 élèves de Première scientifique.',
    },
    milestones: [
      { label: 'Sélection par le Conseil de Classe & Proviseur', date: 'Octobre 2026', status: 'DONE' },
      { label: 'Versement 1re tranche & remise des kits', date: 'Novembre 2026', status: 'DONE' },
      { label: 'Versement solde trimestriel & suivi mentorat', date: 'Janvier 2027', status: 'UPCOMING' },
    ],
    executionReports: [
      {
        title: 'Liste consolidée des 25 boursiers 2026',
        date: '2026-10-28',
        summary: 'Critères d’excellence académique et d’enquête sociale certifiés.',
      },
    ],
    contributions: [
      {
        id: 'c-201',
        contributorName: 'Idriss Coulibaly',
        promotionYear: 1997,
        amount: 750000,
        currency: 'FCFA',
        date: '2026-10-30',
        method: 'ORANGE_MONEY',
        isAnonymous: false,
        message: 'Soutien à deux boursiers de Terminale C.',
      },
    ],
  },
  {
    id: 'proj-infirmerie',
    title: 'Réhabilitation & Équipement de l’Infirmerie du Campus',
    category: 'Santé & Bien-être',
    status: 'EN_COURS',
    summary:
      'Dotation en matériel de premiers secours, lits médicaux, analyseurs de dépistage et stock de médicaments essentiels pour les internes.',
    context:
      'Piloté par les médecins anciens du LGB, ce programme sécurise la prise en charge sanitaire quotidienne de plus de 1 800 élèves.',
    imageUrl: '/assets/images/bingerville_historic_heritage_1794382830908.jpg',
    budgetGoal: 8000000,
    budgetRaised: 5200000,
    contributorsCount: 64,
    progressPercentage: 65,
    deadline: '2027-02-28',
    milestones: [
      { label: 'Audit sanitaire et liste des équipements', date: 'Septembre 2026', status: 'DONE' },
      { label: 'Acquisition des lits et réfrigérateurs médicaux', date: 'Décembre 2026', status: 'IN_PROGRESS' },
    ],
    executionReports: [
      {
        title: 'Rapport d’audit médical du campus',
        date: '2026-09-12',
        summary: 'Établi par le Dr. Sébastien Yapi et la direction du lycée.',
      },
    ],
    contributions: [
      {
        id: 'c-301',
        contributorName: 'Dr. Sébastien Yapi',
        promotionYear: 1995,
        amount: 1000000,
        currency: 'FCFA',
        date: '2026-10-05',
        method: 'MTN_MOMO',
        isAnonymous: false,
        message: 'Pour la santé et la sérénité de nos jeunes frères internes.',
      },
    ],
  },
];

export const INITIAL_JOB_OFFERS: JobOffer[] = [
  {
    id: 'job-001',
    title: 'Lead Cloud & DevSecOps Engineer',
    type: 'CDI',
    company: 'Fintech West Africa Group',
    sector: 'Technologie, Numérique & IA',
    location: 'Abidjan — Cocody',
    postedBy: 'Amadou Touré',
    postedByPromo: 2002,
    postedDate: '2026-11-04',
    deadline: '2026-12-20',
    description:
      'Piloter l’infrastructure Kubernetes, la conformité PCI-DSS et la haute disponibilité de nos plateformes de paiement mobile dans la zone UEMOA.',
    requirements: [
      'Diplôme d’ingénieur ou Master en informatique (INP-HB, ESATIC ou équivalent)',
      '5 ans minimum sur AWS / GCP et Terraform',
      'Maîtrise des architectures de paiement temps réel',
    ],
    contactEmail: 'recrutement@fintechwa.ci',
    contactPhone: '+225 07 00 00 00 00',
    applicationUrl: 'https://carrieres.fintechwa.ci/offres/lead-cloud-devsecops',
    applicationSubject: '[ALGB-2026] Candidature Lead Cloud & DevSecOps Engineer',
    applicationDocuments: [
      'CV détaillé au format PDF',
      'Lettre de motivation précisant votre disponibilité',
      'Certifications Cloud / liens vers réalisations techniques',
    ],
    applicationInstructions:
      'Aucune candidature ne se fait sur le portail ALGB. Adressez directement votre dossier par e-mail à recrutement@fintechwa.ci ou via le lien de l’entreprise avant le 20 décembre 2026 en mentionnant votre promotion ALGB.',
  },
  {
    id: 'job-002',
    title: 'Directeur Contrôle de Gestion & Risques UEMOA',
    type: 'EXECUTIVE',
    company: 'Banque Régionale Atlantique',
    sector: 'Banque, Finance & Assurance',
    location: 'Abidjan — Plateau',
    postedBy: 'Idriss Coulibaly',
    postedByPromo: 1997,
    postedDate: '2026-11-08',
    deadline: '2026-12-31',
    description:
      'Superviser le pilotage budgétaire des filiales et accompagner les comités d’audit selon les normes BCEAO / Bâle III.',
    requirements: [
      'Master Finance / Expertise comptable (DEC, CFA apprécié)',
      '10 ans d’expérience en direction financière bancaire',
    ],
    contactEmail: 'carrieres-exec@algb-alumni.ci',
    contactPhone: '+225 05 00 00 00 00',
    applicationSubject: '[EXEC-ALGB] Candidature Directeur Contrôle de Gestion & Risques',
    applicationDocuments: [
      'CV exécutif complet (PDF)',
      'Note de motivation et synthèse de vos réalisations UEMOA',
      'Deux références professionnelles vérifiables',
    ],
    applicationInstructions:
      'Transmission directe et confidentielle auprès de la direction recrutement à carrieres-exec@algb-alumni.ci avant le 31 décembre 2026 (objet recommandé ci-contre).',
  },
  {
    id: 'job-003',
    title: 'Ingénieur Travaux Génie Civil (Ouvrages d’Art)',
    type: 'ALTERNANCE',
    company: 'Cabinet d’Ingénierie & BTP Côte d’Ivoire',
    sector: 'BTP, Génie Civil & Infrastructures',
    location: 'Yamoussoukro / Abidjan',
    postedBy: 'Jean-Luc Bamba',
    postedByPromo: 1988,
    postedDate: '2026-11-10',
    deadline: '2027-01-15',
    description:
      'Intégrer les équipes de maîtrise d’œuvre sur les grands chantiers routiers et bâtiments publics en Côte d’Ivoire.',
    requirements: [
      'Élève-ingénieur en dernière année BTP / Génie Civil',
      'Maîtrise d’AutoCAD, Civil 3D et suivi de chantier',
    ],
    contactEmail: 'stages-btp@algb-alumni.ci',
    contactPhone: '+225 01 00 00 00 00',
    applicationSubject: '[ALTERNANCE-BTP] Candidature Ingénieur Travaux Génie Civil',
    applicationDocuments: [
      'CV actualisé (PDF)',
      'Lettre de motivation',
      'Calendrier d’alternance de votre école et derniers relevés académiques',
    ],
    applicationInstructions:
      'Regroupez toutes les pièces en un seul fichier PDF et envoyez-le directement par e-mail à stages-btp@algb-alumni.ci en indiquant votre ville de mobilité (Yamoussoukro ou Abidjan).',
  },
  {
    id: 'job-004',
    title: 'Stagiaire Data Science & Scoring Crédit',
    type: 'STAGE',
    company: 'Banque Atlantique / Groupe BCP',
    sector: 'Banque, Finance & Assurance',
    location: 'Abidjan — Plateau',
    postedBy: 'Stéphane Kassi',
    postedByPromo: 2018,
    postedDate: '2026-11-12',
    deadline: '2026-12-28',
    description:
      'Stage de fin d’études (6 mois, pré-embauche) sur la modélisation prédictive et la détection de fraude par machine learning.',
    requirements: [
      'Master 2 Data Science, Statistiques ou Ingénieur ENSEA / INP-HB',
      'Python, SQL, scikit-learn et visualisation de données',
    ],
    contactEmail: 'data-talents@algb-alumni.ci',
    applicationUrl: 'https://recrutement.groupebcp.ci/stages/data-science-scoring',
    applicationSubject: '[STAGE-DATA] Candidature Data Science & Scoring Crédit',
    applicationDocuments: [
      'CV détaillé (PDF)',
      'Lettre de motivation mentionnant votre promotion ALGB',
      'Dates de stage souhaitées et accord de convention de votre établissement',
    ],
    applicationInstructions:
      'Envoyez votre dossier complet par e-mail à data-talents@algb-alumni.ci ou déposez-le sur la page dédiée du recruteur avant le 28 décembre 2026.',
  },
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-001',
    title: 'Grand Gala Annuel & Assemblée Générale Ordinaire 2026 à Bingerville',
    category: 'EVENEMENTS',
    date: '2026-11-14',
    author: 'Secrétariat Général ALGB',
    summary:
      'Les inscriptions pour la Grande Journée des Retrouvailles et le Gala de Bienfaisance du 19 décembre 2026 sont officiellement ouvertes.',
    content:
      'Chers camarades et doyens,\n\nL’Amicale des Anciens Élèves du Lycée de Garçons de Bingerville vous convie le samedi 19 décembre 2026 sur le campus historique pour l’Assemblée Générale Ordinaire suivie du Dîner de Gala.\n\nAu programme : remise solennelle des 25 bourses d’excellence, visite du chantier de la Grande Bibliothèque Scientifique et intronisation des nouveaux membres enrôlés en 2026.',
    imageUrl: '/assets/images/alumni_gala_networking_1794580776213.jpg',
    isImportant: true,
  },
  {
    id: 'news-002',
    title: '75 % de l’objectif atteint pour la Grande Bibliothèque Scientifique',
    category: 'ANNONCES',
    date: '2026-11-08',
    author: 'Commission Infrastructures',
    summary:
      'Grâce à la mobilisation de 142 contributeurs et des promotions 1988 et 2002, les travaux électriques et solaires sont achevés.',
    content:
      'La Commission Infrastructures confirme l’achèvement des travaux de toiture, de climatisation solaire et de câblage fibre optique au sein de la bibliothèque du LGB. La livraison des 2 500 manuels scientifiques est programmée pour décembre 2026.',
    imageUrl: '/assets/images/school_library_excellence_1794382830305.jpg',
    isImportant: false,
  },
  {
    id: 'news-003',
    title: 'Prix de l’Innovation Numérique UEMOA décerné à Amadou Touré (Promo 2002)',
    category: 'REUSSITE',
    date: '2026-10-29',
    author: 'Cellule Communication ALGB',
    summary:
      'Notre secrétaire général et CTO est distingué à Dakar pour le déploiement de solutions d’inclusion financière interopérables.',
    content:
      'L’ensemble du réseau ALGB salue la distinction reçue par Amadou Touré (Promotion 2002), qui met activement son expérience au service des jeunes ingénieurs dans le programme de mentorat de l’Amicale.',
    imageUrl: '/assets/images/alumni_reunion_ceremony_1794382829849.jpg',
    isImportant: false,
  },
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-001',
    title: 'Assemblée Générale & Grand Gala des Retrouvailles 2026',
    type: 'GALA',
    date: '19 Décembre 2026',
    time: '09h30 - 23h00',
    location: 'Amphithéâtre du LGB & Allée des Palmiers',
    city: 'Bingerville',
    summary: 'Bilan statutaire, remise des bourses d’excellence et dîner de fraternité inter-promotions.',
    description:
      'Temps fort annuel de la communauté ALGB réunissant les promotions de 1970 à 2025 autour du campus historique, de la remise des prix aux majors de Terminale et du dîner de soutien aux chantiers.',
    imageUrl: '/assets/images/alumni_reunion_ceremony_1794382829849.jpg',
    attendeesCount: 284,
  },
  {
    id: 'evt-002',
    title: 'Conférence Métiers : Intelligence Artificielle & Souveraineté Économique',
    type: 'CONFERENCE',
    date: '28 Novembre 2026',
    time: '15h00 - 18h30',
    location: 'Auditorium Plateau',
    city: 'Abidjan',
    summary: 'Table ronde animée par des alumni ingénieurs, data scientists et dirigeants bancaires.',
    description:
      'Rencontre d’orientation et de partage d’expérience ouverte aux promotions récentes et aux élèves des classes préparatoires.',
    imageUrl: '/assets/images/alumni_gala_networking_1794580776213.jpg',
    attendeesCount: 136,
  },
  {
    id: 'evt-003',
    title: 'Afterwork Diaspora Europe & Lancement du Parrainage 2027',
    type: 'NETWORKING',
    date: '23 Janvier 2027',
    time: '18h30 - 21h30',
    location: 'Espace Étoile',
    city: 'Paris',
    summary: 'Accueil des jeunes diplômés installés en Europe et présentation des projets 2027.',
    description:
      'Moment convivial organisé par la section Diaspora France & Europe pour renforcer les synergies professionnelles et l’accompagnement des nouveaux arrivants.',
    imageUrl: '/assets/images/bingerville_lycee_campus_1794382827777.jpg',
    attendeesCount: 74,
  },
];

const paidMonths2026Full = [
  '2026-01',
  '2026-02',
  '2026-03',
  '2026-04',
  '2026-05',
  '2026-06',
  '2026-07',
  '2026-08',
  '2026-09',
  '2026-10',
  '2026-11',
];

export const INITIAL_TRANSACTIONS: MemberTransaction[] = [
  {
    id: 'tx-001',
    reference: 'ALGB-ADH-2026-1001',
    memberId: 'mem-001',
    memberName: 'Amadou Touré',
    promotionYear: 2002,
    type: 'DROIT_ADHESION',
    title: 'Droits d’Adhésion Statutaire ALGB',
    description: 'Inscription statutaire et délivrance de la carte membre officielle.',
    amount: 10000,
    currency: 'FCFA',
    date: '2026-01-12',
    method: 'WAVE',
    status: 'PAYE',
    receiptNumber: 'REC-2026-1001',
    validatedBy: 'Idriss Coulibaly (Trésorier)',
  },
  {
    id: 'tx-002',
    reference: 'ALGB-COT-2026-1002',
    memberId: 'mem-001',
    memberName: 'Amadou Touré',
    promotionYear: 2002,
    type: 'COTISATION_MENSUELLE',
    title: 'Cotisations Mensuelles 2026 (Jan – Nov)',
    description: 'Règlement anticipé de 11 mensualités 2026.',
    monthYears: paidMonths2026Full,
    amount: 55000,
    currency: 'FCFA',
    date: '2026-01-12',
    method: 'WAVE',
    status: 'PAYE',
    receiptNumber: 'REC-2026-1002',
    validatedBy: 'Idriss Coulibaly (Trésorier)',
  },
  {
    id: 'tx-003',
    reference: 'ALGB-COT-2026-1003',
    memberId: 'mem-002',
    memberName: 'Dr. Sébastien Yapi',
    promotionYear: 1995,
    type: 'COTISATION_MENSUELLE',
    title: 'Cotisations Mensuelles 2026 (Jan – Déc)',
    description: 'Cotisation annuelle complète exercice 2026.',
    monthYears: [...paidMonths2026Full, '2026-12'],
    amount: 60000,
    currency: 'FCFA',
    date: '2026-01-15',
    method: 'ORANGE_MONEY',
    status: 'PAYE',
    receiptNumber: 'REC-2026-1003',
    validatedBy: 'Idriss Coulibaly (Trésorier)',
  },
  {
    id: 'tx-004',
    reference: 'ALGB-COT-2026-1004',
    memberId: 'mem-003',
    memberName: 'Jean-Luc Bamba',
    promotionYear: 1988,
    type: 'COTISATION_MENSUELLE',
    title: 'Cotisations Mensuelles 2026 (Jan – Nov)',
    description: 'Règlement annuel par virement bancaire.',
    monthYears: paidMonths2026Full,
    amount: 55000,
    currency: 'FCFA',
    date: '2026-02-02',
    method: 'VIREMENT',
    status: 'PAYE',
    receiptNumber: 'REC-2026-1004',
    validatedBy: 'Idriss Coulibaly (Trésorier)',
  },
  {
    id: 'tx-005',
    reference: 'ALGB-COT-2026-1005',
    memberId: 'mem-004',
    memberName: 'Maître Moussa Diomandé',
    promotionYear: 1982,
    type: 'COTISATION_MENSUELLE',
    title: 'Cotisations Mensuelles 2026 (Jan – Nov)',
    description: 'Cotisation statutaire 2026.',
    monthYears: paidMonths2026Full,
    amount: 55000,
    currency: 'FCFA',
    date: '2026-02-10',
    method: 'CARTE_BANCAIRE',
    status: 'PAYE',
    receiptNumber: 'REC-2026-1005',
    validatedBy: 'Idriss Coulibaly (Trésorier)',
  },
  {
    id: 'tx-006',
    reference: 'ALGB-COT-2026-1006',
    memberId: 'mem-006',
    memberName: 'Idriss Coulibaly',
    promotionYear: 1997,
    type: 'COTISATION_MENSUELLE',
    title: 'Cotisations Mensuelles 2026 (Jan – Déc)',
    description: 'Règlement complet exercice 2026.',
    monthYears: [...paidMonths2026Full, '2026-12'],
    amount: 60000,
    currency: 'FCFA',
    date: '2026-01-18',
    method: 'ORANGE_MONEY',
    status: 'PAYE',
    receiptNumber: 'REC-2026-1006',
    validatedBy: 'Système Trésorerie ALGB',
  },
  {
    id: 'tx-007',
    reference: 'ALGB-COT-2026-1007',
    memberId: 'mem-005',
    memberName: 'Stéphane Kassi',
    promotionYear: 2018,
    type: 'COTISATION_MENSUELLE',
    title: 'Cotisations Mensuelles 2026 (Jan – Juin)',
    description: 'Premier semestre 2026 acquitté.',
    monthYears: ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06'],
    amount: 30000,
    currency: 'FCFA',
    date: '2026-06-20',
    method: 'MTN_MOMO',
    status: 'PAYE',
    receiptNumber: 'REC-2026-1007',
    validatedBy: 'Idriss Coulibaly (Trésorier)',
  },
  {
    id: 'tx-008',
    reference: 'ALGB-COT-2026-1008',
    memberId: 'mem-005',
    memberName: 'Stéphane Kassi',
    promotionYear: 2018,
    type: 'COTISATION_MENSUELLE',
    title: 'Cotisation Juillet – Août 2026 (En attente)',
    description: 'Virement en attente de pointage Trésorerie.',
    monthYears: ['2026-07', '2026-08'],
    amount: 10000,
    currency: 'FCFA',
    date: '2026-11-05',
    method: 'VIREMENT',
    status: 'EN_ATTENTE',
    receiptNumber: 'REC-2026-1008',
  },
];

export const INITIAL_PHOTOS: GalleryPhoto[] = [
  {
    id: 'pho-001',
    title: 'Allée des Palmiers & Pavillon Historique',
    category: 'HISTOIRE',
    year: 'Archives 1955',
    imageUrl: '/assets/images/bingerville_historic_heritage_1794382830908.jpg',
    caption: 'Vue d’époque sur l’allée magistrale menant au bâtiment administratif du Lycée de Garçons.',
  },
  {
    id: 'pho-002',
    title: 'Anciens Élèves de l’Internat — Archives',
    category: 'HISTOIRE',
    year: 'Archives 1978',
    imageUrl: '/assets/images/algb_vintage_students_archive_1794388532357.jpg',
    caption: 'Promotion scientifique devant le bloc des classes préparatoires au baccalauréat.',
  },
  {
    id: 'pho-003',
    title: 'Campus Principal du Lycée de Bingerville',
    category: 'PROMOTIONS',
    year: '2025',
    imageUrl: '/assets/images/bingerville_lycee_campus_1794382827777.jpg',
    caption: 'Les bâtiments rénovés accueillant les 1 800 élèves actuels sur le plateau de Bingerville.',
  },
  {
    id: 'pho-004',
    title: 'Cérémonie Solennelle des Retrouvailles',
    category: 'CEREMONIES',
    year: '2025',
    imageUrl: '/assets/images/alumni_reunion_ceremony_1794382829849.jpg',
    caption: 'Remise des bourses et accueil des délégations nationales et de la diaspora.',
  },
  {
    id: 'pho-005',
    title: 'Gala & Réseautage Inter-Promotions',
    category: 'RETROUVAILLES',
    year: '2026',
    imageUrl: '/assets/images/alumni_gala_networking_1794580776213.jpg',
    caption: 'Moments d’échanges entre doyens et jeunes diplômés lors de la soirée annuelle à Abidjan.',
  },
  {
    id: 'pho-006',
    title: 'Grande Bibliothèque Scientifique',
    category: 'ACTIONS',
    year: '2026',
    imageUrl: '/assets/images/school_library_excellence_1794382830305.jpg',
    caption: 'Aménagement des nouveaux rayonnages financés par le fonds de solidarité ALGB.',
  },
];

export const INITIAL_VIDEOS: YouTubeVideo[] = [
  {
    id: 'vid-001',
    youtubeId: 'dQw4w9WgXcQ',
    title: 'Lycée de Garçons de Bingerville : Plus d’un Siècle d’Excellence (Documentaire)',
    category: 'DOCUMENTAIRE',
    duration: '18:45',
    viewsCount: '42,3 k vues',
    publishedDate: 'Octobre 2026',
    thumbnailUrl: '/assets/images/algb_youtube_doc_cover_1794388504553.jpg',
    description:
      'Grand documentaire d’archives retraçant l’histoire du LGB depuis 1903, à travers les témoignages des doyens, proviseurs et majors nationaux.',
    isFeatured: true,
  },
  {
    id: 'vid-002',
    youtubeId: 'M7lc1UVf-VE',
    title: 'Retour sur le Grand Gala & la Remise des Bourses 2025',
    category: 'RETROUVAILLES',
    duration: '11:20',
    viewsCount: '19,8 k vues',
    publishedDate: 'Décembre 2025',
    thumbnailUrl: '/assets/images/algb_youtube_gala_ceremony_1794388517940.jpg',
    description:
      'Temps forts de la soirée de bienfaisance et allocutions des représentants de promotions à Abidjan.',
  },
  {
    id: 'vid-003',
    youtubeId: 'aqz-KE-bpKQ',
    title: 'Chantier Bibliothèque Scientifique : Avancement des Travaux',
    category: 'PROJETS',
    duration: '07:15',
    viewsCount: '12,1 k vues',
    publishedDate: 'Septembre 2026',
    thumbnailUrl: '/assets/images/school_library_excellence_1794382830305.jpg',
    description:
      'Visite commentée par l’ingénieur Jean-Luc Bamba (Promo 1988) des installations solaires et numériques du campus.',
  },
];

export const INITIAL_MENTORSHIP_REQUESTS: MentorshipRequestRecord[] = [
  {
    id: 'mreq-001',
    mentorId: 'mem-001',
    mentorName: 'Amadou Touré',
    mentorRole: 'Chief Technology Officer',
    menteeId: 'mem-005',
    menteeName: 'Stéphane Kassi',
    menteePromo: 2018,
    objective: 'Transition vers le leadership technique et l’architecture data à grande échelle.',
    status: 'ACCEPTEE',
    createdAt: '2026-10-18',
  },
];

export const INITIAL_JOB_APPLICATIONS: JobApplicationRecord[] = [];
