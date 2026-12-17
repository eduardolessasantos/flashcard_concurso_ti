import React from 'react';
import { Crown, Flame, Trophy } from 'lucide-react';
import { GamificationState, getLevelInfo } from '../services/gamification';

interface TopGamificationBarProps {
  gamification: GamificationState;
  accuracyRate?: number;
  onOpenAchievements: () => void;
}

export const TopGamificationBar: React.FC<TopGamificationBarProps> = ({
  gamification,
  accuracyRate,
  onOpenAchievements,
}) => {
  const levelInfo = getLevelInfo(gamification.totalXp);
  const computedAccuracy =
    typeof accuracyRate === 'number' && gamification.totalCardsAnswered > 0
      ? accuracyRate
      : gamification.totalCardsAnswered > 0
        ? Math.round((gamification.totalCorrectAnswers / gamification.totalCardsAnswered) * 100)
        : null;

  return (
    <section
      aria-label="Progresso e gamificação do usuário"
      className="bg-slate-900/95 border-b border-slate-800 px-3 sm:px-6 lg:px-8 py-2.5 md:py-2 md:sticky md:top-0 z-50 backdrop-blur-md shadow-md overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap md:flex-nowrap items-center justify-between gap-x-3 gap-y-2 md:gap-4">
        {/* Nível e XP do Usuário */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30 shrink-0">
            <Crown className="w-4 h-4" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="font-bold text-white text-xs sm:text-sm truncate">
              <span className="sm:hidden">
                Nv. {levelInfo.levelNumber} · {levelInfo.levelTitle}
              </span>
              <span className="hidden sm:inline">{levelInfo.level}</span>
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
              <span className="font-semibold text-indigo-300">{gamification.totalXp} XP</span>
              {computedAccuracy !== null && (
                <>
                  <span aria-hidden="true" className="text-slate-600">
                    •
                  </span>
                  <span className="text-emerald-400 font-medium">{computedAccuracy}% acerto</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Streak & Botão Conquistas (no mobile fica na 1ª linha à direita; no desktop fica à direita da barra) */}
        <div className="flex items-center gap-2 shrink-0 md:order-3">
          <div
            className="min-h-[36px] flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/25 rounded-full text-amber-400 font-bold cursor-default"
            title={`Ofensiva de ${gamification.currentStreak} dias consecutivos de estudo! Estude diariamente para manter seu bônus de +50 XP.`}
          >
            <Flame className="w-4 h-4 fill-amber-500 text-amber-500 shrink-0" />
            <span className="text-xs whitespace-nowrap">{gamification.currentStreak}d</span>
          </div>

          <button
            type="button"
            onClick={onOpenAchievements}
            className="min-h-[36px] flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-200 hover:text-white border border-indigo-500/40 rounded-full font-bold text-xs transition-all shadow-sm active:scale-98 cursor-pointer whitespace-nowrap"
            title="Abrir painel de conquistas, badges e ranking semanal"
          >
            <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="hidden sm:inline">Conquistas</span>
            <span className="sm:hidden">Badges</span>
            {gamification.unlockedBadgeIds.length > 0 && (
              <span className="hidden lg:inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-indigo-500/30 text-[10px] text-indigo-100">
                {gamification.unlockedBadgeIds.length}
              </span>
            )}
          </button>
        </div>

        {/* Barra de XP (linha própria full-width em mobile/tablet pequeno; centralizada em md+) */}
        <div className="order-3 w-full md:order-2 md:flex-1 md:max-w-sm lg:max-w-md">
          <div className="flex justify-between items-center text-[11px] mb-1 font-semibold gap-2">
            <span className="text-slate-400 tabular-nums">{levelInfo.minXp} XP</span>
            <span className="text-indigo-300 font-bold text-center truncate">
              {levelInfo.progressPercent}% para o próx. nível
            </span>
            <span className="text-slate-400 tabular-nums">{levelInfo.maxXp} XP</span>
          </div>
          <div
            role="progressbar"
            aria-label="Progresso de XP para o próximo nível"
            aria-valuenow={levelInfo.progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="w-full h-2 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/60"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${Math.max(4, levelInfo.progressPercent)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
