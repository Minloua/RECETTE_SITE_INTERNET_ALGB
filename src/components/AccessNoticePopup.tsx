import React, { useEffect, useRef, useState } from 'react';
import { Lock, KeyRound, CreditCard, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AUTO_CLOSE_SECONDS = 8;

export const AccessNoticePopup: React.FC = () => {
  const {
    isBootstrapReady,
    currentRole,
    activeCredential,
    isCurrentMemberUpToDate,
    currentMemberFinancialSummary,
    openAuthModal,
    openPaymentModal,
    setActiveTab,
  } = useApp();

  const [visible, setVisible] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(AUTO_CLOSE_SECONDS);
  const [isPaused, setIsPaused] = useState(false);
  const shownForSessionKeyRef = useRef<string | null>(null);

  const isRestrictedProfile =
    isBootstrapReady && !isCurrentMemberUpToDate;
  const sessionKey = isRestrictedProfile
    ? `${currentRole}:${activeCredential?.id || 'VISITEUR'}`
    : null;

  useEffect(() => {
    if (!isBootstrapReady) return;

    if (isCurrentMemberUpToDate) {
      setVisible(false);
      shownForSessionKeyRef.current = null;
      return;
    }

    if (sessionKey && shownForSessionKeyRef.current !== sessionKey) {
      shownForSessionKeyRef.current = sessionKey;
      setSecondsLeft(AUTO_CLOSE_SECONDS);
      setIsPaused(false);
      setVisible(true);
    }
  }, [isBootstrapReady, isCurrentMemberUpToDate, sessionKey]);

  useEffect(() => {
    if (!visible || isPaused) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setVisible(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [visible, isPaused]);

  if (!visible || isCurrentMemberUpToDate) return null;

  const isVisitor = currentRole === 'VISITEUR' || !activeCredential;
  const overdueCount = currentMemberFinancialSummary?.overdueMonths.length ?? 0;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-live="polite"
      aria-label={
        isVisitor
          ? 'Information sur les accès visiteur'
          : 'Information sur les accès cotisation'
      }
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:top-24 sm:bottom-auto sm:right-5 z-50 sm:w-[440px] max-w-full rounded-xl border-2 border-[#F2B705] bg-[#FEF8E6] dark:bg-[#242014] text-[#141413] dark:text-zinc-100 shadow-2xl p-4 sm:p-5 space-y-3.5 transition-all animate-in fade-in slide-in-from-top-4 duration-300 no-print"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#141413] text-[#F2B705] flex items-center justify-center shrink-0 mt-0.5">
            <Lock className="w-4 h-4" />
          </div>
          <div className="space-y-1 text-xs">
            <div className="font-heading font-bold text-sm text-[#141413] dark:text-white leading-snug">
              {isVisitor
                ? 'Compte Visiteur — Accès limité'
                : 'Cotisation non à jour — Accès limité'}
            </div>
            <p className="text-[#141413]/90 dark:text-zinc-200 leading-relaxed">
              {isVisitor ? (
                <>
                  Vous n’avez pas accès aux données qui demandent d’être à jour de vos cotisations
                  (Annuaire des Anciens Élèves, professions et contacts des membres, Espace Membre,
                  Carrières au cœur du réseau, Mentorat &amp; Collège des Dirigeants, statuts de
                  cotisations et QR Code). Les Promotions restent consultables sans contacts ni
                  profession.
                </>
              ) : (
                <>
                  Votre compte n’est pas à jour de cotisation
                  {overdueCount > 0 ? ` (${overdueCount} mois à régulariser)` : ''}. L’Annuaire
                  des Anciens Élèves, les professions et contacts des membres, Carrières au cœur du
                  réseau et Mentorat &amp; Collège des Dirigeants restent masqués jusqu’à
                  régularisation. Les Promotions restent consultables sans contacts ni profession.
                </>
              )}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Fermer la fenêtre d’information"
          className="p-1 rounded-lg text-[#4A4A48] hover:text-[#141413] dark:text-zinc-300 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="pt-2.5 border-t border-[#141413]/15 dark:border-white/15 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-medium text-[#4A4A48] dark:text-zinc-400">
          {isPaused ? 'Fermeture en pause' : `Fermeture dans ${secondsLeft} s`}
        </span>

        <div className="flex items-center gap-2">
          {isVisitor ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setVisible(false);
                  openAuthModal();
                }}
                className="px-3 py-1.5 rounded-lg bg-[#141413] hover:bg-black text-[#F2B705] text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <KeyRound className="w-3 h-3" />
                <span>Se connecter</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setVisible(false);
                  setActiveTab('adhesion');
                }}
                className="px-3 py-1.5 rounded-lg border border-[#141413]/25 dark:border-white/25 bg-white/80 dark:bg-white/5 text-[#141413] dark:text-white text-[11px] font-semibold hover:bg-white dark:hover:bg-white/10 cursor-pointer transition-colors"
              >
                Adhérer
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setVisible(false);
                  openPaymentModal({
                    type: 'COTISATION_MENSUELLE',
                    selectedMonths: currentMemberFinancialSummary?.overdueMonths,
                  });
                }}
                className="px-3 py-1.5 rounded-lg bg-[#141413] hover:bg-black text-[#F2B705] text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <CreditCard className="w-3 h-3" />
                <span>Régulariser</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setVisible(false);
                  setActiveTab('espace-membre');
                }}
                className="px-3 py-1.5 rounded-lg border border-[#141413]/25 dark:border-white/25 bg-white/80 dark:bg-white/5 text-[#141413] dark:text-white text-[11px] font-semibold hover:bg-white dark:hover:bg-white/10 cursor-pointer transition-colors"
              >
                Espace Membre
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
