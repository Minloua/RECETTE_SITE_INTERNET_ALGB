import React from 'react';
import { useApp } from '../context/AppContext';
import { EXECUTIVE_BOARD, HISTORIC_TIMELINE } from '../data/mockData';
import { getFeedCategoryLabel } from '../components/NewsFeed';
import {
  ArrowRight,
  MapPin,
  Users,
  GraduationCap,
  Shield,
  CheckCircle2,
  Calendar,
  BookOpen,
  Clock,
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const {
    setActiveTab,
    events,
    news,
    registerForEvent,
    isCurrentMemberUpToDate,
  } = useApp();

  const nextEvent = events[0];
  const upcomingEventsPreview = events.slice(0, 3);
  const magazinePreview = news.slice(0, 2);
  const boardPreview = EXECUTIVE_BOARD.slice(0, 6);
  const timelinePreview = HISTORIC_TIMELINE;

  const amicaleValues = [
    {
      title: 'Excellence & Mérite Académique',
      detail: 'Promouvoir le travail acharné, la rigueur intellectuelle et récompenser les meilleurs talents.',
    },
    {
      title: 'Fraternité & Solidarité Agissante',
      detail: 'Ne laisser aucun ancien élève ni aucun jeune élève isolé dans l’adversité.',
    },
    {
      title: 'Devoir de Mémoire & Préservation',
      detail: 'Sauvegarder le patrimoine architectural, historique et archivistique du Lycée de Bingerville.',
    },
    {
      title: 'Intégrité & Transparence',
      detail: 'Gouvernance démocratique, traçabilité rigoureuse de chaque cotisation et don perçu.',
    },
  ];

  return (
    <div className="bg-[#F8F8F6] dark:bg-[#141413] text-[#141413] dark:text-[#F8F8F6] transition-colors">
      {/* 1. HERO SECTION — Noir Carbone (#141413) */}
      <section className="bg-[#141413] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#F2B705] font-semibold">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Réseau Officiel - Amicale des Anciens Élèves du Lycée de Garçons de Bingerville</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-heading font-bold text-white leading-[1.12] tracking-tight">
                Une histoire d’excellence, un réseau mondial d’engagement.
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl">
                Depuis 1903, le Lycée de Garçons de Bingerville forme des bâtisseurs, dirigeants et
                scientifiques. Retrouvez vos promotions, activez le mentorat exécutif et soutenez les
                bourses d’études de la nouvelle génération.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('adhesion')}
                  className="px-6 py-3.5 rounded-lg bg-[#F2B705] hover:bg-[#dfa704] text-[#141413] font-semibold text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Rejoindre le réseau</span>
                  <ArrowRight className="w-4 h-4 text-[#141413]" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('anciens')}
                  className="px-5 py-3.5 rounded-lg border border-white/50 text-white hover:bg-white hover:text-[#141413] font-medium text-sm transition-colors cursor-pointer"
                >
                  {isCurrentMemberUpToDate ? 'Explorer l’annuaire' : 'Promotions & Annuaire'}
                </button>
              </div>

              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-[#F2B705] tabular-nums">
                    8 500+
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">Alumni recensés</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-white tabular-nums">
                    70+
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">Promotions actives</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-white tabular-nums">
                    28 pays
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">Sections diaspora</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src="/assets/images/alumni_hero_graduates_1794580775498.jpg"
                  alt="Anciens élèves diplômés du Lycée de Garçons de Bingerville"
                  className="w-full h-[320px] sm:h-[420px] lg:h-[460px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/90 via-transparent to-transparent" />
                {nextEvent && (
                  <div className="absolute bottom-4 left-4 right-4 bg-[#141413]/90 backdrop-blur-md border border-white/15 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-[#F2B705]">
                        Prochain rendez-vous · {nextEvent.date}
                      </span>
                      <p className="text-xs sm:text-sm font-heading font-semibold text-white mt-0.5">
                        {nextEvent.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('actualites')}
                      className="px-3.5 py-2 rounded-lg bg-[#F2B705] hover:bg-[#dfa704] text-[#141413] text-xs font-semibold shrink-0 cursor-pointer transition-colors"
                    >
                      Voir l’agenda
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTION → L'AMICALE — Missions, Valeurs & Bureau Exécutif */}
      <section className="bg-[#F8F8F6] dark:bg-[#191917] py-16 sm:py-20 border-b border-black/5 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#16324F] dark:text-[#F2B705] flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>Institution · L’Amicale (ALGB)</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-heading font-bold text-[#141413] dark:text-white">
                L’Amicale des Anciens Élèves (ALGB)
              </h2>
              <p className="text-sm text-[#4A4A48] dark:text-zinc-400 max-w-2xl">
                « Une histoire, des générations, un même engagement. » Gouvernance démocratique,
                Bureau Exécutif national, statuts officiels (Loi n° 60-315) et transparence financière.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('amicale')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#16324F] hover:bg-[#1e4268] text-white text-xs font-semibold transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>Découvrir L’Amicale & les statuts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Vocation & Valeurs Cardinales */}
            <div className="lg:col-span-5 bg-white dark:bg-[#20201e] rounded-xl p-6 sm:p-7 shadow-editorial border border-black/5 dark:border-white/10 space-y-5">
              <div className="space-y-2">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#16324F] dark:text-[#F2B705]">
                  Vocation Fraternelle & Valeurs Cardinales
                </span>
                <h3 className="text-xl font-heading font-bold text-[#141413] dark:text-white">
                  La Raison d’Être de notre Amicale
                </h3>
                <p className="text-xs text-[#4A4A48] dark:text-zinc-300 leading-relaxed">
                  Créée pour maintenir vivace la flamme de la fraternité et de la reconnaissance,
                  l’ALGB fédère toutes les promotions du Lycée de Garçons de Bingerville autour de la
                  transmission intergénérationnelle.
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-black/10 dark:border-white/10">
                {amicaleValues.map((val, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-[#16324F] dark:text-[#F2B705] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#141413] dark:text-white block">{val.title}</strong>
                      <span className="text-[#4A4A48] dark:text-zinc-400">{val.detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bureau Exécutif (Mandat 2024 – 2027) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {boardPreview.map((officer, idx) => (
                <article
                  key={idx}
                  onClick={() => setActiveTab('amicale')}
                  className="bg-white dark:bg-[#20201e] rounded-xl p-5 shadow-editorial border border-black/5 dark:border-white/10 hover:border-[#16324F]/40 dark:hover:border-[#F2B705]/50 transition-all cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#4A4A48] dark:text-zinc-400 mb-1.5">
                      <span className="text-[#16324F] dark:text-[#F2B705] font-semibold font-mono">
                        {officer.mandate}
                      </span>
                      <span className="font-medium">{officer.promotion}</span>
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#4A4A48] dark:text-zinc-400">
                      {officer.role}
                    </div>
                    <h3 className="text-base font-heading font-bold text-[#141413] dark:text-white mt-0.5">
                      {officer.name}
                    </h3>
                    <p className="text-xs text-[#4A4A48] dark:text-zinc-300 mt-1 line-clamp-2">
                      {officer.profession}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-black/5 dark:border-white/10 text-[11px] text-[#16324F] dark:text-[#F2B705] font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{officer.status}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INSTITUTION → HISTOIRE & PATRIMOINE — Bleu Outremer Profond (#16324F) */}
      <section className="bg-[#16324F] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[#F2B705] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Institution · Histoire & Patrimoine (1903 — Aujourd’hui)</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-heading font-bold text-white">
                Histoire du Lycée de Garçons de Bingerville
              </h2>
              <p className="text-sm text-slate-200 max-w-2xl font-editorial italic">
                « Plus d’un siècle au cœur de la formation républicaine, intellectuelle et civique de la nation ivoirienne. »
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('histoire')}
              className="px-4 py-2.5 rounded-lg bg-[#F2B705] hover:bg-[#dfa704] text-[#141413] text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 self-start md:self-auto"
            >
              <span>Explorer l’Histoire & les Archives</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#141413]" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-white/15 bg-[#141413] flex flex-col justify-between">
              <div className="relative h-56 sm:h-64">
                <img
                  src="/assets/images/bingerville_historic_heritage_1794382830908.jpg"
                  alt="Allée historique des palmiers royaux du Lycée de Bingerville"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/85 via-transparent to-transparent" />
              </div>
              <div className="p-6 space-y-3">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#F2B705]">
                  Origines & Contexte
                </span>
                <h3 className="text-xl font-heading font-bold text-white">
                  Bingerville, Sanctuaire de l’Esprit et de la Rigueur
                </h3>
                <p className="text-xs text-slate-200 leading-relaxed">
                  Érigée sur les plateaux salubres dominant la lagune Ébrié après le transfert de la
                  capitale coloniale en 1899, l’école primaire supérieure est devenue le creuset des
                  séries scientifiques C et D et des amitiés indéfectibles forgées à l’internat.
                </p>
                <div className="p-3 rounded-lg bg-white/10 border border-white/15 text-[11px] italic font-editorial text-[#FEF8E6]">
                  « Bien faire et se tenir droit, pour que brille le flambeau de Bingerville. »
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {timelinePreview.map((era, idx) => (
                <article
                  key={idx}
                  onClick={() => setActiveTab('histoire')}
                  className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl p-4 sm:p-5 transition-colors cursor-pointer space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#F2B705]">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{era.year}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-300">
                      <MapPin className="w-3 h-3 text-[#F2B705]" />
                      <span>{era.location}</span>
                    </span>
                  </div>
                  <h3 className="text-base font-heading font-bold text-white">{era.title}</h3>
                  <p className="text-xs text-slate-200 leading-relaxed">{era.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. VIE DU RÉSEAU → ÉVÉNEMENTS, GALAS & PORTRAITS — Terracotta & Albâtre */}
      <section className="bg-[#FFF7ED] dark:bg-[#221712] text-[#141413] dark:text-white py-16 sm:py-20 border-t border-[#C2410C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#C2410C] dark:text-orange-400">
                <Calendar className="w-4 h-4" />
                <span>Vie du Réseau & Magazine Alumni</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-heading font-bold text-[#141413] dark:text-white leading-tight">
                Événements, Galas & Portraits
              </h2>

              <p className="text-sm text-[#4A4A48] dark:text-zinc-300 leading-relaxed">
                Retrouvez le calendrier des grands rendez-vous de l’ALGB, inscrivez-vous aux
                conférences et explorez nos dossiers rédactionnels sur les parcours d’anciens.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('actualites')}
              className="px-5 py-3 rounded-lg bg-[#C2410C] hover:bg-[#9a3412] text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer transition-colors self-start md:self-auto"
            >
              <span>Voir tout l’agenda & le magazine</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Prochains rendez-vous de l'agenda ALGB */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEventsPreview.map((ev) => (
              <article
                key={ev.id}
                className="bg-white dark:bg-[#1e1e1c] rounded-xl overflow-hidden shadow-editorial border border-black/5 dark:border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={ev.imageUrl}
                      alt={ev.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#C2410C] text-white text-[10px] font-semibold">
                      {ev.date}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
                      {ev.type.replace('_', ' ')}
                    </div>
                    <h3 className="text-lg font-heading font-bold text-[#141413] dark:text-white leading-snug">
                      {ev.title}
                    </h3>
                    <p className="text-xs text-[#4A4A48] dark:text-zinc-300 leading-relaxed line-clamp-3">
                      {ev.summary}
                    </p>
                    <div className="text-[11px] text-[#4A4A48] dark:text-zinc-400 space-y-1 pt-1">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400 shrink-0" />
                        <span>{ev.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400 shrink-0" />
                        <span className="truncate">
                          {ev.location} · {ev.city}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#4A4A48] dark:text-zinc-400 inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#C2410C] dark:text-orange-400" />
                    <span>{ev.attendeesCount} participants</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => registerForEvent(ev.id)}
                    className="px-4 py-2 rounded-lg bg-[#F2B705] hover:bg-[#dfa704] text-[#141413] text-xs font-semibold cursor-pointer transition-colors"
                  >
                    S’inscrire
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* À la Une du Magazine ALGB */}
          {magazinePreview.length > 0 && (
            <div className="pt-4 border-t border-[#C2410C]/15 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-[#C2410C] dark:text-orange-400">
                  <BookOpen className="w-4 h-4" />
                  <span>Le Magazine ALGB · Articles & Portraits récents</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('actualites')}
                  className="text-xs font-semibold text-[#141413] dark:text-[#F2B705] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Tous les dossiers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {magazinePreview.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => setActiveTab('actualites')}
                    className="bg-white dark:bg-[#1e1e1c] rounded-xl overflow-hidden shadow-editorial border border-black/5 dark:border-white/10 grid grid-cols-1 sm:grid-cols-12 cursor-pointer group"
                  >
                    <div className="sm:col-span-5 relative h-44 sm:h-auto overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold uppercase tracking-wider text-[#C2410C] dark:text-orange-400">
                            {getFeedCategoryLabel(item.category)}
                          </span>
                          <span className="text-[#4A4A48] dark:text-zinc-400">{item.date}</span>
                        </div>
                        <h3 className="text-base font-heading font-bold text-[#141413] dark:text-white group-hover:text-[#C2410C] dark:group-hover:text-[#F2B705] transition-colors leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#4A4A48] dark:text-zinc-300 leading-relaxed line-clamp-2 font-editorial">
                          {item.summary}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px]">
                        <span className="text-[#4A4A48] dark:text-zinc-400 truncate pr-2">
                          {item.author}
                        </span>
                        <span className="font-semibold text-[#141413] dark:text-[#F2B705] shrink-0">
                          Lire le dossier →
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
