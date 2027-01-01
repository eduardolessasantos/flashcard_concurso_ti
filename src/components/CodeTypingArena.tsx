import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  GraduationCap,
  HelpCircle,
  Zap,
  Clock,
  Trophy,
  Terminal,
  Code2,
} from 'lucide-react';
import { LicaoCodigoDigitacao, LinguagemCodigo } from '../types';

interface CodeTypingArenaProps {
  lesson: LicaoCodigoDigitacao;
  onExitLesson: () => void;
  playClickSound: (isError: boolean) => void;
  playSuccessSound: () => void;
}

const normalizeCodeSnippet = (raw: string, language: LinguagemCodigo, suffix: string): string => {
  let cleaned = raw.trim().replace(/\s+/g, ' ');
  if (suffix.trim().startsWith(';') && cleaned.endsWith(';')) {
    cleaned = cleaned.slice(0, -1).trim();
  }
  if (language === 'SQL') {
    cleaned = cleaned.toLowerCase();
  }
  return cleaned;
};

const normalizeCompact = (raw: string, language: LinguagemCodigo, suffix: string): string => {
  return normalizeCodeSnippet(raw, language, suffix)
    .replace(/\s*([=<>!+\-*/,():])\s*/g, '$1');
};

export const CodeTypingArena: React.FC<CodeTypingArenaProps> = ({
  lesson,
  onExitLesson,
  playClickSound,
  playSuccessSound,
}) => {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [typedCode, setTypedCode] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [isLessonFinished, setIsLessonFinished] = useState(false);

  // Study assistance toggles
  const [showGhostGuide, setShowGhostGuide] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Metrics
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [totalKeyStrokes, setTotalKeyStrokes] = useState(0);
  const [totalErrors, setTotalErrors] = useState(0);
  const [completedCharsTotal, setCompletedCharsTotal] = useState(0);

  // Fixation quiz state
  const [quizAnswer, setQuizAnswer] = useState<'CERTO' | 'ERRADO' | null>(null);
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const currentChallenge = lesson.desafios[challengeIndex];
  const targetAnswer = currentChallenge?.lacunaResposta || '';

  // Timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (startTime && !isCompleted && !isLessonFinished) {
      interval = setInterval(() => {
        setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
      }, 500);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [startTime, isCompleted, isLessonFinished]);

  // Autofocus input on challenge change
  useEffect(() => {
    if (!isCompleted && !isLessonFinished) {
      inputRef.current?.focus();
    }
  }, [challengeIndex, isCompleted, isLessonFinished]);

  const isAnswerValid = (candidate: string): boolean => {
    if (!currentChallenge) return false;
    const acceptedList = [
      currentChallenge.lacunaResposta,
      ...(currentChallenge.respostasAceitas || []),
    ];

    const normUser = normalizeCodeSnippet(candidate, lesson.linguagem, currentChallenge.sufixoLacuna);
    const compactUser = normalizeCompact(candidate, lesson.linguagem, currentChallenge.sufixoLacuna);

    return acceptedList.some((expected) => {
      const normExpected = normalizeCodeSnippet(expected, lesson.linguagem, currentChallenge.sufixoLacuna);
      const compactExpected = normalizeCompact(expected, lesson.linguagem, currentChallenge.sufixoLacuna);
      return normUser === normExpected || compactUser === compactExpected;
    });
  };

  const completeCurrentChallenge = (finalValue: string) => {
    setIsCompleted(true);
    setValidationError(null);
    setCompletedCharsTotal((prev) => prev + finalValue.trim().length);
    playSuccessSound();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isCompleted || !currentChallenge) return;
    const value = e.target.value;

    if (!startTime && value.length > 0) {
      setStartTime(Date.now());
    }

    if (value.length > typedCode.length) {
      setTotalKeyStrokes((prev) => prev + 1);
      if (showGhostGuide) {
        const lastIdx = value.length - 1;
        const mismatch = lastIdx >= targetAnswer.length || value[lastIdx] !== targetAnswer[lastIdx];
        if (mismatch) {
          setTotalErrors((prev) => prev + 1);
          playClickSound(true);
        } else {
          playClickSound(false);
        }
      } else {
        playClickSound(false);
      }
    }

    setTypedCode(value);
    if (validationError) setValidationError(null);

    // In Guided mode, auto-complete on exact character match for fluid typing rhythm
    if (showGhostGuide && value === targetAnswer) {
      completeCurrentChallenge(value);
    }
  };

  const handleValidateCode = () => {
    if (isCompleted || !currentChallenge) return;
    if (!typedCode.trim()) {
      setValidationError('Digite o trecho de código que completa a lacuna antes de validar.');
      playClickSound(true);
      inputRef.current?.focus();
      return;
    }

    if (isAnswerValid(typedCode)) {
      completeCurrentChallenge(typedCode);
    } else {
      setTotalErrors((prev) => prev + 1);
      setValidationError(
        'O código ainda não produz a saída esperada. Revise a sintaxe, consulte a dica ou ative o guia de digitação.'
      );
      playClickSound(true);
      inputRef.current?.focus();
    }
  };

  const handleNextChallenge = () => {
    if (challengeIndex + 1 < lesson.desafios.length) {
      setChallengeIndex((prev) => prev + 1);
      setTypedCode('');
      setIsCompleted(false);
      setShowHint(false);
      setValidationError(null);
      setQuizAnswer(null);
      setIsQuizSubmitted(false);
    } else {
      setIsLessonFinished(true);
    }
  };

  const handleRestartLesson = () => {
    setChallengeIndex(0);
    setTypedCode('');
    setIsCompleted(false);
    setIsLessonFinished(false);
    setShowHint(false);
    setValidationError(null);
    setStartTime(null);
    setElapsedSeconds(0);
    setTotalKeyStrokes(0);
    setTotalErrors(0);
    setCompletedCharsTotal(0);
    setQuizAnswer(null);
    setIsQuizSubmitted(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!isCompleted) {
        handleValidateCode();
      } else {
        if (currentChallenge?.perguntaFixacao && !isQuizSubmitted) return;
        handleNextChallenge();
      }
    }
  };

  const { wpm, accuracy } = useMemo(() => {
    const minutes = Math.max(elapsedSeconds / 60, 0.05);
    const totalChars = completedCharsTotal + (isCompleted ? 0 : typedCode.trim().length);
    const calculatedWpm = Math.round(totalChars / 5 / minutes);
    const calculatedAccuracy =
      totalKeyStrokes > 0
        ? Math.max(0, Math.round(((totalKeyStrokes - totalErrors) / totalKeyStrokes) * 100))
        : 100;
    return { wpm: calculatedWpm || 0, accuracy: calculatedAccuracy };
  }, [elapsedSeconds, completedCharsTotal, isCompleted, typedCode, totalKeyStrokes, totalErrors]);

  const progressPercent = useMemo(() => {
    const completedParts = challengeIndex + (isCompleted ? 1 : 0);
    return Math.round((completedParts / lesson.desafios.length) * 100);
  }, [challengeIndex, isCompleted, lesson.desafios.length]);

  const formattedTime = `${Math.floor(elapsedSeconds / 60)}:${(elapsedSeconds % 60)
    .toString()
    .padStart(2, '0')}`;

  // ==================== LESSON COMPLETED SCREEN ====================
  if (isLessonFinished) {
    return (
      <div className="max-w-xl mx-auto w-full bg-slate-900/95 border border-slate-800 rounded-3xl p-6 sm:p-8 text-center space-y-6 shadow-2xl">
        <div className="w-16 h-16 bg-indigo-500/15 text-amber-400 rounded-2xl flex items-center justify-center mx-auto border border-amber-500/30">
          <Trophy className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-indigo-300">
            {lesson.linguagem} · {lesson.banca}
          </p>
          <h2 className="text-2xl font-extrabold text-white">
            Trilha de Código Concluída
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Você completou os {lesson.desafios.length} desafios práticos de{' '}
            <strong className="text-slate-200">{lesson.titulo}</strong>.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 p-3 sm:p-4 bg-slate-950/70 rounded-2xl border border-slate-800">
          <div className="space-y-1 min-w-0">
            <span className="text-[11px] text-slate-400 font-medium block truncate">Velocidade</span>
            <p className="text-lg sm:text-2xl font-black text-indigo-400 font-mono tabular-nums">
              {wpm} <span className="text-[10px] sm:text-xs font-normal text-slate-500">WPM</span>
            </p>
          </div>
          <div className="space-y-1 border-x border-slate-800 px-1 min-w-0">
            <span className="text-[11px] text-slate-400 font-medium block truncate">Precisão</span>
            <p className="text-lg sm:text-2xl font-black text-emerald-400 font-mono tabular-nums">
              {accuracy}%
            </p>
          </div>
          <div className="space-y-1 min-w-0">
            <span className="text-[11px] text-slate-400 font-medium block truncate">Tempo</span>
            <p className="text-lg sm:text-2xl font-black text-slate-200 font-mono tabular-nums">
              {formattedTime}
            </p>
          </div>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 text-left flex items-start gap-3">
          <div className="p-2 bg-indigo-600/20 rounded-xl text-indigo-300 shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs">
            <p className="font-bold text-slate-200">Orientação do Professor</p>
            <p className="text-slate-400 leading-relaxed">
              Escrever a sintaxe exata sem depender de autocomplete fortalece sua memória para questões de análise de código e provas discursivas de TI.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestartLesson}
            className="flex-1 min-h-[44px] py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-colors flex items-center justify-center gap-2 border border-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Repetir Trilha</span>
          </button>
          <button
            type="button"
            onClick={onExitLesson}
            className="flex-1 min-h-[44px] py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Escolher Outra Linguagem</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  if (!currentChallenge) return null;

  const blankLineNumber = currentChallenge.linhasAntes.length + 1;

  return (
    <div className="space-y-5">
      {/* Top Progress & Live Telemetry Strip */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span className="font-bold text-indigo-400">
            Desafio {challengeIndex + 1} de {lesson.desafios.length}
          </span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="font-semibold text-slate-200">{lesson.linguagem}</span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="text-slate-400">{currentChallenge.titulo}</span>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>{wpm}</span>
            <span className="text-[10px] text-slate-500">WPM</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-300">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>{accuracy}%</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>{formattedTime}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden">
        <div
          className="bg-indigo-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Challenge Objective + Code Editor Container */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        {/* Objective Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-900">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Code2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>{lesson.linguagem}</span>
              <span aria-hidden="true">·</span>
              <span>Banca {lesson.banca}</span>
            </div>
            <p className="text-sm text-slate-100 font-medium leading-relaxed">
              {currentChallenge.objetivo}
            </p>
          </div>

          {/* Expected Output Preview */}
          <div className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 shrink-0">
            <span className="block text-[10px] font-medium text-slate-400 mb-0.5">
              Saída esperada
            </span>
            <code className="text-xs font-mono text-emerald-300 whitespace-pre-wrap">
              {currentChallenge.saidaEsperada}
            </code>
          </div>
        </div>

        {/* Code Canvas with Line Numbers & Interactive Blank */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="p-4 sm:p-6 bg-slate-950/90 font-mono text-xs sm:text-sm leading-7 overflow-x-auto cursor-text"
        >
          {/* Lines Before */}
          {currentChallenge.linhasAntes.map((line, idx) => (
            <div key={`before-${idx}`} className="flex items-start gap-4">
              <span className="w-6 text-right text-slate-600 select-none tabular-nums shrink-0">
                {idx + 1}
              </span>
              <pre className="text-slate-300 whitespace-pre">{line}</pre>
            </div>
          ))}

          {/* Interactive Blank Line */}
          <div
            className={`flex items-start gap-4 -mx-4 sm:-mx-6 px-4 sm:px-6 py-1.5 my-1 transition-colors ${
              isCompleted
                ? 'bg-emerald-950/35 border-y border-emerald-500/30'
                : validationError
                  ? 'bg-rose-950/30 border-y border-rose-500/30'
                  : 'bg-indigo-950/35 border-y border-indigo-500/30'
            }`}
          >
            <span className="w-6 text-right text-indigo-400 font-bold select-none tabular-nums shrink-0">
              {blankLineNumber}
            </span>
            <div className="whitespace-pre-wrap break-all flex-1">
              <span className="text-slate-300">{currentChallenge.prefixoLacuna}</span>

              {/* Rendered Blank Slot */}
              {isCompleted ? (
                <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/40">
                  {typedCode.trim()}
                </span>
              ) : showGhostGuide ? (
                <span className="inline-flex flex-wrap items-center px-1.5 py-0.5 rounded bg-slate-900 border border-indigo-400/50">
                  {targetAnswer.split('').map((char, idx) => {
                    const isCurrent = idx === typedCode.length;
                    let charClass = 'text-slate-500';
                    if (idx < typedCode.length) {
                      charClass =
                        typedCode[idx] === char
                          ? 'text-emerald-400 bg-emerald-500/15 font-semibold'
                          : 'text-rose-400 bg-rose-500/20 underline decoration-rose-500 font-bold';
                    }
                    return (
                      <span
                        key={idx}
                        className={`${charClass} ${
                          isCurrent ? 'bg-indigo-500/30 text-white border-b-2 border-indigo-400' : ''
                        }`}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </span>
                    );
                  })}
                </span>
              ) : (
                <span className="inline-block min-w-[140px] px-2 py-0.5 rounded bg-slate-900 border border-dashed border-indigo-400/60 text-indigo-200 font-semibold">
                  {typedCode || (
                    <span className="text-slate-500 font-normal italic">
                      complete o código aqui
                    </span>
                  )}
                </span>
              )}

              <span className="text-slate-300">{currentChallenge.sufixoLacuna}</span>
            </div>
          </div>

          {/* Lines After */}
          {currentChallenge.linhasDepois.map((line, idx) => (
            <div key={`after-${idx}`} className="flex items-start gap-4">
              <span className="w-6 text-right text-slate-600 select-none tabular-nums shrink-0">
                {blankLineNumber + idx + 1}
              </span>
              <pre className="text-slate-300 whitespace-pre">{line}</pre>
            </div>
          ))}
        </div>

        {/* Dedicated Typing Input & Controls Bar */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-900/95 space-y-3">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor="code-completion-input" className="sr-only">
              Digite o trecho de código que completa a lacuna
            </label>
            <input
              id="code-completion-input"
              ref={inputRef}
              type="text"
              value={typedCode}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              disabled={isCompleted}
              placeholder={
                showGhostGuide
                  ? 'Digite exatamente o trecho exibido no guia acima...'
                  : 'Digite o trecho que faz o código funcionar e pressione Enter...'
              }
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 font-mono text-sm text-white placeholder:text-slate-500 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={handleValidateCode}
              disabled={isCompleted}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Executar e Validar</span>
            </button>
          </div>

          {/* Secondary Utility Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowGhostGuide((prev) => !prev);
                  inputRef.current?.focus();
                }}
                disabled={isCompleted}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                  showGhostGuide
                    ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-200'
                    : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {showGhostGuide ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showGhostGuide ? 'Ocultar guia de digitação' : 'Mostrar guia de digitação'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                disabled={isCompleted}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                <span>{showHint ? 'Ocultar dica' : 'Ver dica de sintaxe'}</span>
              </button>

              {typedCode.length > 0 && !isCompleted && (
                <button
                  type="button"
                  onClick={() => {
                    setTypedCode('');
                    setValidationError(null);
                    inputRef.current?.focus();
                  }}
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 text-slate-400 hover:text-slate-200 text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Limpar</span>
                </button>
              )}
            </div>

            <span className="text-[11px] font-mono text-slate-500 tabular-nums">
              {typedCode.length} / {targetAnswer.length} caracteres
            </span>
          </div>

          {/* Progressive Syntax Hint */}
          {showHint && !isCompleted && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200 flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-100 block mb-0.5">Dica de sintaxe</strong>
                <span>{currentChallenge.dicaSintaxe}</span>
              </div>
            </div>
          )}

          {/* Validation Error Feedback */}
          {validationError && !isCompleted && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200 flex items-start gap-2.5"
            >
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-rose-100 block mb-0.5">Revise o trecho digitado</strong>
                <span>{validationError}</span>
              </div>
            </div>
          )}

          {/* Simulated Execution Success Console */}
          {isCompleted && (
            <div className="p-3.5 rounded-xl bg-emerald-950/35 border border-emerald-500/35 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Código validado e executado com sucesso</span>
              </div>
              <div className="flex items-start gap-2 text-xs font-mono text-slate-200 bg-slate-950/80 rounded-lg px-3 py-2 border border-slate-800">
                <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <pre className="whitespace-pre-wrap">{currentChallenge.saidaEsperada}</pre>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Professor Mentor Panel */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 transition-all ${
          isCompleted
            ? 'bg-slate-900 border-indigo-500/40 shadow-xl'
            : 'bg-slate-900/60 border-slate-800/80 opacity-80'
        }`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
              isCompleted
                ? 'bg-indigo-600 text-white border-indigo-400'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            <GraduationCap className="w-5 h-5" />
          </div>

          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-bold text-white">Professor Mentor</h4>
              <span className="text-xs text-slate-400">
                · {isCompleted ? 'Análise do código' : 'Aguardando validação'}
              </span>
            </div>

            {!isCompleted ? (
              <p className="text-xs text-slate-400 leading-relaxed">
                Complete a lacuna para que o código produza a saída esperada. Se quiser treinar apenas a velocidade e memória muscular da sintaxe, ative o botão "Mostrar guia de digitação".
              </p>
            ) : (
              <div className="space-y-3">
                <div className="bg-indigo-950/40 border border-indigo-500/30 rounded-xl p-3.5 text-xs text-indigo-100 leading-relaxed flex items-start gap-2.5">
                  <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Por que funciona</strong>
                    {currentChallenge.explicacaoProfessor}
                  </div>
                </div>

                {currentChallenge.alertaBanca && (
                  <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-3.5 text-xs text-amber-200 leading-relaxed flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-100 block mb-0.5">
                        Alerta de Prova ({lesson.banca})
                      </strong>
                      {currentChallenge.alertaBanca}
                    </div>
                  </div>
                )}

                {currentChallenge.perguntaFixacao && (
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-white">
                      <HelpCircle className="w-4 h-4 text-indigo-400" />
                      <span>Pergunta Relâmpago de Fixação</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      "{currentChallenge.perguntaFixacao.pergunta}"
                    </p>

                    {!isQuizSubmitted ? (
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setQuizAnswer('CERTO');
                            setIsQuizSubmitted(true);
                          }}
                          className="flex-1 min-h-[40px] py-2 px-3 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold transition-colors cursor-pointer"
                        >
                          CERTO
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setQuizAnswer('ERRADO');
                            setIsQuizSubmitted(true);
                          }}
                          className="flex-1 min-h-[40px] py-2 px-3 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-300 text-xs font-bold transition-colors cursor-pointer"
                        >
                          ERRADO
                        </button>
                      </div>
                    ) : (
                      <div
                        className={`p-3 rounded-lg border text-xs leading-relaxed ${
                          quizAnswer === currentChallenge.perguntaFixacao.gabarito
                            ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                            : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                        }`}
                      >
                        <div className="font-bold mb-1 flex items-center gap-1.5">
                          {quizAnswer === currentChallenge.perguntaFixacao.gabarito ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              <span>
                                Correto! Gabarito: {currentChallenge.perguntaFixacao.gabarito}
                              </span>
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="w-4 h-4 text-rose-400" />
                              <span>
                                Atenção! O gabarito é {currentChallenge.perguntaFixacao.gabarito}.
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-slate-300 text-[11px]">
                          {currentChallenge.perguntaFixacao.explicacao}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextChallenge}
                    className="min-h-[44px] py-2.5 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors shadow-lg shadow-indigo-600/25 flex items-center gap-2 cursor-pointer"
                  >
                    <span>
                      {challengeIndex + 1 < lesson.desafios.length
                        ? 'Próximo Desafio de Código'
                        : 'Finalizar e Ver Desempenho'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
