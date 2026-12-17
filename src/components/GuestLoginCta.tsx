import React, { useEffect, useRef, useState } from 'react';
import { LogIn, X, Cloud, Trophy, Flame, Sparkles, ArrowRight } from 'lucide-react';

interface GuestLoginCtaProps {
  onOpenAuth: () => void;
  isAuthModalOpen: boolean;
}

const DISMISS_STORAGE_KEY = 'fcti_guest_login_hint_dismissed';
const INITIAL_DELAY_MS = 12000; // Espera 12s para não interromper a chegada à página
const VISIBLE_DURATION_MS = 9500; // Permanece visível por ~9.5s (pausa ao passar mouse/foco)
const COOLDOWN_MS = 90000; // Espera 90s antes de uma segunda (e última) aparição suave
const MAX_AUTO_SHOWS_PER_SESSION = 2;

export const GuestLoginCta: React.FC<GuestLoginCtaProps> = ({
  onOpenAuth,
  isAuthModalOpen,
}) => {
  const [isHintVisible, setIsHintVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(DISMISS_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const showCountRef = useRef(0);
  const showTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (showTimerRef.current !== null) {
      window.clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const handleDismiss = () => {
    clearTimers();
    setIsHintVisible(false);
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleOpenAuthClick = () => {
    clearTimers();
    setIsHintVisible(false);
    onOpenAuth();
  };

  // Esconde imediatamente se o modal de login for aberto
  useEffect(() => {
    if (isAuthModalOpen) {
      clearTimers();
      setIsHintVisible(false);
    }
  }, [isAuthModalOpen]);

  // Agenda aparições muito espaçadas e limitadas a 2 por sessão
  useEffect(() => {
    if (dismissed || isAuthModalOpen || isHintVisible) return;
    if (showCountRef.current >= MAX_AUTO_SHOWS_PER_SESSION) return;

    const delay = showCountRef.current === 0 ? INITIAL_DELAY_MS : COOLDOWN_MS;

    showTimerRef.current = window.setTimeout(() => {
      showCountRef.current += 1;
      setIsHintVisible(true);
    }, delay);

    return () => {
      if (showTimerRef.current !== null) {
        window.clearTimeout(showTimerRef.current);
        showTimerRef.current = null;
      }
    };
  }, [dismissed, isAuthModalOpen, isHintVisible]);

  // Auto-oculta suavemente após alguns segundos, pausando se o usuário estiver lendo
  useEffect(() => {
    if (!isHintVisible || isPaused) return;

    hideTimerRef.current = window.setTimeout(() => {
      setIsHintVisible(false);
    }, VISIBLE_DURATION_MS);

    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };
  }, [isHintVisible, isPaused]);

  // Fecha com tecla Escape para acessibilidade
  useEffect(() => {
    if (!isHintVisible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isHintVisible]);

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={handleOpenAuthClick}
        aria-describedby={isHintVisible ? 'guest-login-benefits-hint' : undefined}
        className="login-cta-gentle relative overflow-hidden min-h-[44px] flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-xs font-bold transition-colors active:scale-98 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
      >
        <span
          aria-hidden="true"
          className="login-cta-sheen-beam pointer-events-none absolute inset-y-0 left-0 w-10"
        />
        <LogIn className="w-3.5 h-3.5 shrink-0 relative z-10" />
        <span className="relative z-10">Entrar</span>
        <span className="hidden sm:inline relative z-10">/ Cadastrar</span>
      </button>

      {/* Balão discreto e espaçado destacando os benefícios do cadastro */}
      <div
        id="guest-login-benefits-hint"
        role="region"
        aria-label="Benefícios de criar conta gratuita"
        aria-hidden={!isHintVisible}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        className={`absolute right-0 top-full mt-3 z-50 w-[min(19.5rem,calc(100vw-1.5rem))] origin-top-right transition-all duration-500 ease-out ${
          isHintVisible
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 -translate-y-1.5 scale-95 pointer-events-none'
        }`}
      >
        {/* Seta apontando para o botão Entrar */}
        <div
          aria-hidden="true"
          className="absolute -top-1.5 right-6 sm:right-8 w-3 h-3 rotate-45 bg-slate-900 border-l border-t border-indigo-500/35"
        />

        <div className="relative rounded-2xl bg-slate-900/98 backdrop-blur-md border border-indigo-500/35 shadow-2xl shadow-slate-950/80 p-3.5 sm:p-4 text-left">
          <div className="flex items-start justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <p className="text-xs font-bold text-white leading-snug">
                Crie sua conta gratuita
              </p>
            </div>
            <button
              type="button"
              onClick={handleDismiss}
              tabIndex={isHintVisible ? 0 : -1}
              aria-label="Fechar dica de cadastro"
              className="w-7 h-7 -mt-1 -mr-1 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <ul className="space-y-2 text-[12px] text-slate-300 leading-snug mb-3">
            <li className="flex items-start gap-2">
              <Cloud className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <span>Salve seus flashcards e estude em qualquer dispositivo</span>
            </li>
            <li className="flex items-start gap-2">
              <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>Acompanhe nível, XP e sua taxa de acertos no topo</span>
            </li>
            <li className="flex items-start gap-2">
              <Flame className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
              <span>Mantenha sua ofensiva diária e desbloqueie badges</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={handleOpenAuthClick}
            tabIndex={isHintVisible ? 0 : -1}
            className="w-full min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <span>Entrar ou cadastrar grátis</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
