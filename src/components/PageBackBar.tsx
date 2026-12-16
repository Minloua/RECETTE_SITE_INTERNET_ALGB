import React from 'react';
import { ArrowLeft, KeyRound, Lock } from 'lucide-react';
import { NavigationTab, useApp } from '../context/AppContext';

const TAB_LABELS: Record<NavigationTab, string> = {
  accueil: 'Accueil',
  amicale: 'L’Amicale',
  histoire: 'Histoire',
  anciens: 'Annuaire',
  reseau: 'Carrières',
  mentorat: 'Mentorat',
  actualites: 'Événements',
  projets: 'Mécénat',
  galerie: 'Médiathèque',
  mediatheque: 'Médiathèque',
  adhesion: 'Adhésion',
  'espace-membre': 'Espace Membre',
  contact: 'Contact',
  admin: 'Administration',
  'mentions-legales': 'Mentions légales',
  confidentialite: 'Confidentialité & ARTCI',
  cgu: 'CGU & Mécénat',
};

export const PageBackBar: React.FC = () => {
  const {
    activeTab,
    previousTab,
    goBack,
    setActiveTab,
    currentRole,
    activeCredential,
    openAuthModal,
  } = useApp();

  const currentLabel = TAB_LABELS[activeTab] || 'Page';
  const previousLabel = previousTab ? TAB_LABELS[previousTab] : null;
  const isVisitor = currentRole === 'VISITEUR' || !activeCredential;

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#191917] border-b border-[#141413]/10 dark:border-white/10 transition-colors no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={goBack}
          aria-label={
            previousLabel
              ? `Retour à la page précédente (${previousLabel})`
              : 'Retour à la page précédente'
          }
          className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-[#141413] dark:bg-[#232320] text-white border border-[#F2B705]/70 hover:bg-[#F2B705] hover:text-[#141413] hover:border-[#F2B705] text-xs sm:text-[13px] font-semibold shadow-xs transition-all duration-200 hover:-translate-x-0.5 active:scale-95 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
        >
          <ArrowLeft className="w-4 h-4 text-[#F2B705] group-hover:text-[#141413] transition-transform duration-200 group-hover:-translate-x-0.5 shrink-0" />
          <span>Retour à la page précédente</span>
          {previousLabel && (
            <span className="hidden sm:inline text-white/75 group-hover:text-[#141413]/85 font-medium">
              · {previousLabel}
            </span>
          )}
        </button>

        <nav
          aria-label="Fil d’Ariane"
          className="hidden sm:flex items-center gap-2 text-xs text-[#4A4A48] dark:text-zinc-400 min-w-0"
        >
          <button
            type="button"
            onClick={() => setActiveTab('accueil')}
            className="hover:text-[#141413] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            Accueil
          </button>
          {activeTab !== 'accueil' && (
            <>
              <span aria-hidden="true" className="text-[#141413]/30 dark:text-white/30">
                /
              </span>
              <span className="font-semibold text-[#141413] dark:text-white truncate">
                {currentLabel}
              </span>
            </>
          )}
        </nav>
      </div>

      {isVisitor && (
        <div
          role="status"
          aria-live="polite"
          className="bg-[#FEF8E6] dark:bg-[#242014] border-t border-[#F2B705]/60"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 text-xs">
            <div className="flex items-start sm:items-center gap-2.5">
              <span className="w-6 h-6 rounded-md bg-[#141413] text-[#F2B705] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                <Lock className="w-3.5 h-3.5" />
              </span>
              <p className="text-[#141413] dark:text-zinc-200 leading-snug">
                <strong className="font-bold">Compte Visiteur :</strong> vous n’avez pas accès aux
                données qui demandent d’être à jour de vos cotisations (Annuaire des Anciens Élèves,
                professions et contacts des membres, Espace Membre, Carrières au cœur du réseau,
                Mentorat &amp; Collège des Dirigeants, statuts de cotisations et QR Code). Les
                Promotions restent consultables sans contacts ni profession.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0 pl-8 md:pl-0">
              <button
                type="button"
                onClick={() => openAuthModal()}
                className="px-3 py-1.5 rounded-lg bg-[#141413] hover:bg-black text-[#F2B705] text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <KeyRound className="w-3 h-3" />
                <span>Se connecter</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('adhesion')}
                className="px-3 py-1.5 rounded-lg border border-[#141413]/25 dark:border-white/25 text-[#141413] dark:text-white text-[11px] font-semibold cursor-pointer"
              >
                Adhérer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
