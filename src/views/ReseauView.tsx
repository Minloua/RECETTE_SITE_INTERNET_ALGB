import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { JobOffer } from '../data/mockData';
import {
  Briefcase,
  MapPin,
  PlusCircle,
  Search,
  Building2,
  CheckCircle2,
  Lock,
  CreditCard,
  KeyRound,
  X,
  Mail,
  Phone,
  Calendar,
  FileText,
  ExternalLink,
  Copy,
  Check,
  Info,
} from 'lucide-react';

type ContractFilter = 'ALL' | 'STAGE' | 'ALTERNANCE' | 'CDI' | 'EXECUTIVE';

export const ReseauView: React.FC = () => {
  const {
    jobOffers,
    protectedStats,
    postJobOffer,
    currentUser,
    currentRole,
    activeCredential,
    isCurrentMemberUpToDate,
    currentMemberFinancialSummary,
    openAuthModal,
    openPaymentModal,
    setActiveTab,
  } = useApp();

  const [contractFilter, setContractFilter] = useState<ContractFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedJobId, setCopiedJobId] = useState<string | null>(null);

  // Publier une offre modal
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    type: 'CDI' as JobOffer['type'],
    company: currentUser?.company || '',
    sector: currentUser?.sector || 'Technologie & Numérique',
    location: 'Abidjan',
    deadline: '2026-12-31',
    description: '',
    requirements: '',
    contactEmail: currentUser?.email || 'recrutement@algb-alumni.ci',
    contactPhone: '',
    applicationUrl: '',
    applicationSubject: '',
    applicationDocuments: 'CV détaillé (PDF)\nLettre de motivation',
    applicationInstructions: '',
  });

  useEffect(() => {
    if (!currentUser) return;
    setNewJob((prev) => ({
      ...prev,
      company: prev.company || currentUser.company || '',
      sector: prev.sector === 'Technologie & Numérique' ? currentUser.sector || prev.sector : prev.sector,
      contactEmail:
        prev.contactEmail === 'recrutement@algb-alumni.ci'
          ? currentUser.email || prev.contactEmail
          : prev.contactEmail,
    }));
  }, [currentUser]);

  const contractTabs: { id: ContractFilter; label: string }[] = [
    { id: 'ALL', label: 'Toutes les offres' },
    { id: 'STAGE', label: 'Stage' },
    { id: 'ALTERNANCE', label: 'Alternance' },
    { id: 'CDI', label: 'CDI' },
    { id: 'EXECUTIVE', label: 'Executive' },
  ];

  const filteredJobs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return jobOffers.filter((job) => {
      if (contractFilter !== 'ALL' && job.type !== contractFilter) return false;
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.sector.toLowerCase().includes(q)
      );
    });
  }, [jobOffers, contractFilter, searchQuery]);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.title.trim() || !newJob.description.trim() || !newJob.contactEmail.trim()) return;

    const docs = newJob.applicationDocuments
      .split('\n')
      .map((d) => d.trim())
      .filter(Boolean);

    postJobOffer({
      title: newJob.title.trim(),
      type: newJob.type,
      company: newJob.company.trim() || 'Entreprise Partenaire ALGB',
      sector: newJob.sector.trim(),
      location: newJob.location.trim(),
      postedBy: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : 'Alumni ALGB',
      postedByPromo: currentUser?.promotionYear || 2002,
      deadline: newJob.deadline || '2026-12-31',
      description: newJob.description.trim(),
      requirements: newJob.requirements
        .split('\n')
        .map((r) => r.trim())
        .filter(Boolean),
      contactEmail: newJob.contactEmail.trim(),
      contactPhone: newJob.contactPhone.trim() || undefined,
      applicationUrl: newJob.applicationUrl.trim() || undefined,
      applicationSubject: newJob.applicationSubject.trim() || undefined,
      applicationDocuments: docs.length > 0 ? docs : undefined,
      applicationInstructions:
        newJob.applicationInstructions.trim() ||
        `Adressez directement votre dossier complet par e-mail à ${newJob.contactEmail.trim()} avant la date limite indiquée.`,
    });

    setJobModalOpen(false);
    setNewJob({
      title: '',
      type: 'CDI',
      company: currentUser?.company || '',
      sector: currentUser?.sector || 'Technologie & Numérique',
      location: 'Abidjan',
      deadline: '2026-12-31',
      description: '',
      requirements: '',
      contactEmail: currentUser?.email || 'recrutement@algb-alumni.ci',
      contactPhone: '',
      applicationUrl: '',
      applicationSubject: '',
      applicationDocuments: 'CV détaillé (PDF)\nLettre de motivation',
      applicationInstructions: '',
    });
  };

  const handleCopyEmail = async (jobId: string, email: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        setCopiedJobId(jobId);
        window.setTimeout(() => {
          setCopiedJobId((curr) => (curr === jobId ? null : curr));
        }, 2000);
      }
    } catch {
      // Clipboard API unavailable
    }
  };

  const getContractLabel = (type: JobOffer['type']) => {
    switch (type) {
      case 'EXECUTIVE':
        return 'Executive';
      case 'ALTERNANCE':
        return 'Alternance';
      case 'STAGE':
        return 'Stage';
      default:
        return type;
    }
  };

  const getCompanyMonogram = (company: string) =>
    company
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');

  const inputClass =
    'w-full bg-[#F8F8F6] dark:bg-[#141413] border border-black/15 dark:border-white/15 focus:border-[#C2410C] dark:focus:border-[#F2B705] rounded-lg px-3.5 py-2.5 text-xs text-[#141413] dark:text-white placeholder-[#4A4A48]/70 focus:outline-none';

  return (
    <div className="bg-[#F8F8F6] dark:bg-[#141413] min-h-screen transition-colors">
      {/* Univers Terracotta doux (#FFF7ED) */}
      <section className="bg-[#FFF7ED] dark:bg-[#221712] border-b border-[#C2410C]/15 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#C2410C] dark:text-orange-400 inline-flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Jeunes Diplômés & Mobilité Exécutive</span>
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-[#141413] dark:text-white">
                Carrières & Opportunités Alumni
              </h1>
              <p className="text-sm text-[#4A4A48] dark:text-zinc-300 leading-relaxed">
                Accédez aux postes ouverts par nos diplômés en poste en Côte d’Ivoire, en Afrique de
                l’Ouest et à l’international, du premier stage jusqu’aux directions générales.
              </p>
            </div>

            {isCurrentMemberUpToDate ? (
              <button
                type="button"
                onClick={() => setJobModalOpen(true)}
                className="px-5 py-3 rounded-lg bg-[#F2B705] hover:bg-[#dfa704] text-[#141413] font-semibold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer transition-colors shrink-0 self-start md:self-auto shadow-xs"
              >
                <PlusCircle className="w-4 h-4 text-[#141413]" />
                <span>Publier une offre</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-[#1e1e1c] border border-[#C2410C]/25 text-[#C2410C] dark:text-orange-300 text-xs font-semibold shrink-0 self-start md:self-auto">
                <Lock className="w-3.5 h-3.5" />
                <span>Réservé aux membres à jour de cotisation</span>
              </span>
            )}
          </div>

          {isCurrentMemberUpToDate && (
            /* Filtres rapides par type de contrat (Terracotta Intense #C2410C) + Recherche */
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {contractTabs.map((tab) => {
                  const active = contractFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setContractFilter(tab.id)}
                      className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C2410C] text-white shadow-xs'
                          : 'bg-white dark:bg-[#1e1e1c] text-[#141413] dark:text-zinc-200 border border-black/10 dark:border-white/10 hover:border-[#C2410C]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-[#4A4A48] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un poste, entreprise, ville..."
                  className="w-full bg-white dark:bg-[#1e1e1c] border border-black/15 dark:border-white/15 focus:border-[#C2410C] rounded-lg pl-9 pr-3 py-2 text-xs text-[#141413] dark:text-white placeholder-[#4A4A48]/70 focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Liste de cartes d'offres (uniquement membres à jour de cotisation) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-6">
        {!isCurrentMemberUpToDate ? (
          <div className="bg-white dark:bg-[#1e1e1c] rounded-xl p-8 sm:p-10 shadow-editorial border border-[#C2410C]/20 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
                <Lock className="w-4 h-4" />
                <span>Carrières au cœur du réseau · {protectedStats.jobOffersCount} opportunités actives</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#141413] dark:text-white">
                {currentRole === 'VISITEUR' || !activeCredential
                  ? 'Compte Visiteur — Accès bloqué (cotisation à jour requise)'
                  : 'Accès exclusif aux membres à jour de cotisation'}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A4A48] dark:text-zinc-300 leading-relaxed">
                {currentRole === 'VISITEUR' || !activeCredential
                  ? 'En tant que visiteur, vous n’avez pas accès aux données nécessitant une cotisation à jour. La consultation des offres de stages, d’alternance, de CDI et de postes exécutifs, les coordonnées des recruteurs ainsi que la publication d’offres sont strictement réservées aux membres connectés à jour de leur cotisation annuelle.'
                  : 'Conformément à la matrice des profils ALGB, la consultation des offres de stages, d’alternance, de CDI et de postes exécutifs, l’accès aux modalités complètes de candidature auprès des recruteurs, ainsi que la publication d’offres, sont réservés aux membres connectés à jour de leur cotisation annuelle.'}
              </p>

              {currentRole !== 'VISITEUR' && activeCredential && currentUser && currentMemberFinancialSummary && (
                <div className="p-3.5 rounded-lg bg-[#FFF7ED] dark:bg-[#2b1b15] border border-[#C2410C]/20 text-xs space-y-1">
                  <div className="font-semibold text-[#C2410C] dark:text-orange-300">
                    Statut de votre dossier ({currentUser.firstName} {currentUser.lastName}) :
                  </div>
                  <div className="text-[#4A4A48] dark:text-zinc-300">
                    {currentMemberFinancialSummary.paidMonths.length} / 12 mois acquittés
                    {currentMemberFinancialSummary.overdueMonths.length > 0 &&
                      ` · ${currentMemberFinancialSummary.overdueMonths.length} mois à régulariser`}
                    {currentMemberFinancialSummary.pendingMonths.length > 0 &&
                      ` · ${currentMemberFinancialSummary.pendingMonths.length} en attente de pointage`}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {currentRole === 'VISITEUR' || !activeCredential ? (
                <>
                  <button
                    type="button"
                    onClick={() => openAuthModal('reseau')}
                    className="px-5 py-3 rounded-lg bg-[#F2B705] hover:bg-[#dfa704] text-[#141413] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <KeyRound className="w-4 h-4 text-[#141413]" />
                    <span>Me connecter avec mon credential</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('adhesion')}
                    className="px-4 py-3 rounded-lg border border-black/15 dark:border-white/15 text-[#141413] dark:text-white text-xs font-medium cursor-pointer"
                  >
                    Adhérer à l’ALGB
                  </button>
                </>
              ) : currentUser ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      openPaymentModal({
                        type: 'COTISATION_MENSUELLE',
                        selectedMonths: currentMemberFinancialSummary?.overdueMonths,
                      })
                    }
                    className="px-5 py-3 rounded-lg bg-[#F2B705] hover:bg-[#dfa704] text-[#141413] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <CreditCard className="w-4 h-4 text-[#141413]" />
                    <span>Régulariser ma cotisation</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('espace-membre')}
                    className="px-4 py-3 rounded-lg border border-black/15 dark:border-white/15 text-[#141413] dark:text-white text-xs font-medium cursor-pointer"
                  >
                    Mon Espace Cotisations
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveTab('espace-membre')}
                  className="px-5 py-3 rounded-lg bg-[#F2B705] hover:bg-[#dfa704] text-[#141413] text-xs font-semibold cursor-pointer transition-colors"
                >
                  Consulter mon profil membre
                </button>
              )}
            </div>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="bg-white dark:bg-[#1e1e1c] rounded-xl p-12 text-center shadow-editorial border border-black/5 dark:border-white/10 space-y-3">
            <Briefcase className="w-10 h-10 text-[#C2410C] mx-auto" />
            <h2 className="text-lg font-heading font-bold text-[#141413] dark:text-white">
              Aucune offre ne correspond à ce filtre
            </h2>
            <p className="text-xs text-[#4A4A48] dark:text-zinc-400">
              Affichez toutes les catégories de contrats ou publiez une nouvelle opportunité.
            </p>
            <button
              type="button"
              onClick={() => {
                setContractFilter('ALL');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-[#F2B705] text-[#141413] text-xs font-semibold cursor-pointer"
            >
              Afficher toutes les offres
            </button>
          </div>
        ) : (
          <>
            <div className="rounded-xl bg-[#FFF7ED] dark:bg-[#221712] border border-[#C2410C]/20 p-4 flex items-start gap-3 text-xs text-[#4A4A48] dark:text-zinc-300">
              <Info className="w-4 h-4 text-[#C2410C] dark:text-orange-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#141413] dark:text-white">
                  Modalités de candidature directe :
                </strong>{' '}
                il n’est pas possible de postuler directement via le site. Chaque offre rassemble
                l’ensemble des informations nécessaires (contact recruteur, lien externe éventuel,
                pièces à fournir, objet recommandé et date limite) pour adresser votre dossier
                directement à l’employeur.
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredJobs.map((job) => {
                const mailtoHref = job.contactEmail
                  ? `mailto:${job.contactEmail}${
                      job.applicationSubject
                        ? `?subject=${encodeURIComponent(job.applicationSubject)}`
                        : `?subject=${encodeURIComponent(`[ALGB] Candidature - ${job.title}`)}`
                    }`
                  : '';

                return (
                  <article
                    key={job.id}
                    className="bg-[#FFFFFF] dark:bg-[#1e1e1c] rounded-xl p-6 shadow-editorial border border-black/5 dark:border-white/10 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5 min-w-0">
                          {/* Logo entreprise monogramme */}
                          <div className="w-12 h-12 rounded-xl bg-[#FFF7ED] dark:bg-[#2b1b15] border border-[#C2410C]/25 flex items-center justify-center font-heading font-bold text-sm text-[#C2410C] dark:text-orange-400 shrink-0">
                            {getCompanyMonogram(job.company) || <Building2 className="w-5 h-5" />}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className="px-2 py-0.5 rounded bg-[#C2410C] text-white text-[10px] font-semibold uppercase tracking-wide">
                                {getContractLabel(job.type)}
                              </span>
                              <span className="px-2.5 py-0.5 rounded bg-[#FEF8E6] text-[#141413] text-[10px] font-semibold">
                                Publié par un Alumni
                              </span>
                            </div>
                            <h3 className="text-lg font-heading font-bold text-[#141413] dark:text-white leading-snug">
                              {job.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4A4A48] dark:text-zinc-300">
                        <span className="font-semibold text-[#141413] dark:text-white">{job.company}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400" />
                          <span>{job.location}</span>
                        </span>
                        <span>· {job.sector}</span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#4A4A48] dark:text-zinc-300 leading-relaxed">
                        {job.description}
                      </p>

                      {job.requirements.length > 0 && (
                        <ul className="space-y-1 text-xs text-[#4A4A48] dark:text-zinc-400">
                          {job.requirements.map((req, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400 shrink-0 mt-0.5" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Bloc complet d'informations pour postuler directement auprès du recruteur */}
                      <div className="rounded-xl bg-[#FFF7ED] dark:bg-[#261a14] border border-[#C2410C]/20 p-4 space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#C2410C]/15">
                          <span className="font-heading font-bold text-sm text-[#141413] dark:text-white">
                            Informations pour postuler
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#C2410C] dark:text-orange-300">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Date limite : {job.deadline}</span>
                          </span>
                        </div>

                        <p className="text-[11px] text-[#4A4A48] dark:text-zinc-300 leading-relaxed">
                          {job.applicationInstructions ||
                            `Les candidatures s’effectuent exclusivement en dehors du site, directement auprès du recruteur à l’adresse ${job.contactEmail || 'indiquée ci-dessous'} avant le ${job.deadline}.`}
                        </p>

                        <div className="space-y-2 pt-1">
                          {job.contactEmail && (
                            <div className="flex flex-wrap items-center justify-between gap-2 bg-white dark:bg-[#1e1e1c] rounded-lg px-3 py-2 border border-black/10 dark:border-white/10">
                              <div className="flex items-center gap-2 min-w-0">
                                <Mail className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400 shrink-0" />
                                <a
                                  href={mailtoHref}
                                  className="font-semibold text-[#141413] dark:text-white hover:underline truncate"
                                >
                                  {job.contactEmail}
                                </a>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopyEmail(job.id, job.contactEmail)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#F8F8F6] dark:bg-[#141413] border border-black/10 dark:border-white/10 text-[11px] font-medium text-[#141413] dark:text-zinc-200 hover:border-[#C2410C] cursor-pointer shrink-0"
                              >
                                {copiedJobId === job.id ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-600" />
                                    <span>Copié</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copier</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}

                          {job.contactPhone && (
                            <div className="flex items-center gap-2 text-[11px] text-[#4A4A48] dark:text-zinc-300">
                              <Phone className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400 shrink-0" />
                              <span>Contact téléphonique :</span>
                              <a
                                href={`tel:${job.contactPhone.replace(/\s+/g, '')}`}
                                className="font-semibold text-[#141413] dark:text-white hover:underline"
                              >
                                {job.contactPhone}
                              </a>
                            </div>
                          )}

                          {job.applicationSubject && (
                            <div className="text-[11px] text-[#4A4A48] dark:text-zinc-300">
                              <span className="font-semibold text-[#141413] dark:text-white">
                                Objet recommandé :
                              </span>{' '}
                              <span className="font-mono bg-white/80 dark:bg-[#1e1e1c] px-1.5 py-0.5 rounded border border-black/10 dark:border-white/10">
                                {job.applicationSubject}
                              </span>
                            </div>
                          )}

                          {job.applicationDocuments && job.applicationDocuments.length > 0 && (
                            <div className="space-y-1 pt-0.5">
                              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#141413] dark:text-white">
                                <FileText className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400" />
                                <span>Pièces à joindre au dossier :</span>
                              </div>
                              <ul className="list-disc list-inside space-y-0.5 text-[11px] text-[#4A4A48] dark:text-zinc-300 pl-1">
                                {job.applicationDocuments.map((doc, idx) => (
                                  <li key={idx}>{doc}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {job.applicationUrl && (
                            <div className="pt-1">
                              <a
                                href={job.applicationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#C2410C] dark:text-orange-300 hover:underline"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Portail externe du recruteur</span>
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-[11px] text-[#4A4A48] dark:text-zinc-400">
                        Déposé par <strong className="text-[#141413] dark:text-white">{job.postedBy}</strong> (Promo{' '}
                        {job.postedByPromo}) · {job.postedDate}
                      </div>
                      <span className="text-[11px] font-medium text-[#4A4A48] dark:text-zinc-400">
                        Candidature directe hors portail
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Modal: Publier une offre */}
      {jobModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white dark:bg-[#1e1e1c] rounded-xl p-6 shadow-2xl border border-black/10 dark:border-white/10 space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
              <h3 className="text-lg font-heading font-bold text-[#141413] dark:text-white">
                Publier une offre sur le portail Carrières
              </h3>
              <button
                type="button"
                onClick={() => setJobModalOpen(false)}
                aria-label="Fermer"
                className="p-1.5 rounded-lg text-[#4A4A48] hover:text-[#141413] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateJob} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                  Intitulé du poste *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Ingénieur Data & Cloud Junior"
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                    Type de contrat *
                  </label>
                  <select
                    value={newJob.type}
                    onChange={(e) => setNewJob({ ...newJob, type: e.target.value as JobOffer['type'] })}
                    className={inputClass}
                  >
                    <option value="STAGE">Stage</option>
                    <option value="ALTERNANCE">Alternance</option>
                    <option value="CDI">CDI</option>
                    <option value="EXECUTIVE">Executive</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                    Entreprise / Institution *
                  </label>
                  <input
                    type="text"
                    required
                    value={newJob.company}
                    onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                    Localisation *
                  </label>
                  <input
                    type="text"
                    required
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                    Secteur *
                  </label>
                  <input
                    type="text"
                    required
                    value={newJob.sector}
                    onChange={(e) => setNewJob({ ...newJob, sector: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                    Date limite *
                  </label>
                  <input
                    type="date"
                    required
                    value={newJob.deadline}
                    onChange={(e) => setNewJob({ ...newJob, deadline: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                  Description de la mission *
                </label>
                <textarea
                  rows={3}
                  required
                  value={newJob.description}
                  onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                  placeholder="Contexte, missions principales et impact..."
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                  Critères recherchés (1 ligne par critère)
                </label>
                <textarea
                  rows={2}
                  value={newJob.requirements}
                  onChange={(e) => setNewJob({ ...newJob, requirements: e.target.value })}
                  placeholder="Ex : Bac+5 École d'Ingénieur ou Commerce&#10;Maîtrise du français et de l'anglais"
                  className={inputClass}
                />
              </div>

              <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-3">
                <div className="font-semibold text-[#C2410C] dark:text-orange-400">
                  Informations de candidature directe (affichées dans l’offre)
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                      E-mail de réception des dossiers *
                    </label>
                    <input
                      type="email"
                      required
                      value={newJob.contactEmail}
                      onChange={(e) => setNewJob({ ...newJob, contactEmail: e.target.value })}
                      placeholder="recrutement@entreprise.ci"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                      Téléphone de contact (optionnel)
                    </label>
                    <input
                      type="text"
                      value={newJob.contactPhone}
                      onChange={(e) => setNewJob({ ...newJob, contactPhone: e.target.value })}
                      placeholder="+225 07 00 00 00 00"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                      Objet recommandé (optionnel)
                    </label>
                    <input
                      type="text"
                      value={newJob.applicationSubject}
                      onChange={(e) => setNewJob({ ...newJob, applicationSubject: e.target.value })}
                      placeholder="[ALGB] Candidature - Intitulé du poste"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                      Lien externe de candidature (optionnel)
                    </label>
                    <input
                      type="url"
                      value={newJob.applicationUrl}
                      onChange={(e) => setNewJob({ ...newJob, applicationUrl: e.target.value })}
                      placeholder="https://carrieres.entreprise.ci/offre"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                    Pièces à fournir (1 document par ligne)
                  </label>
                  <textarea
                    rows={2}
                    value={newJob.applicationDocuments}
                    onChange={(e) => setNewJob({ ...newJob, applicationDocuments: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#141413] dark:text-white mb-1">
                    Instructions aux candidats
                  </label>
                  <textarea
                    rows={2}
                    value={newJob.applicationInstructions}
                    onChange={(e) => setNewJob({ ...newJob, applicationInstructions: e.target.value })}
                    placeholder="Précisez la marche à suivre pour postuler directement auprès du recruteur..."
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setJobModalOpen(false)}
                  className="px-4 py-2 text-[#4A4A48] dark:text-zinc-400 hover:text-[#141413] dark:hover:text-white cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#F2B705] hover:bg-[#dfa704] text-[#141413] font-semibold cursor-pointer"
                >
                  Publier l’offre
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
