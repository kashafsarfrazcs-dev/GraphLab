import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';

export const QuizView: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);

  const total = QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === question.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= total) {
      setCompleted(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    const percentage = Math.round((score / total) * 100);
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-[#182230] dark:text-[#F1F5F9]">
            Practice Quiz Results
          </h1>
          <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
            Review your score and restart anytime to practice again.
          </p>
        </header>

        <section className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A] space-y-5">
          <div className="font-mono text-4xl font-bold text-[#4F46E5] dark:text-[#A5B4FC] tabular-nums">
            {score} / {total}
          </div>
          <div className="text-sm font-medium text-[#64748B] dark:text-[#94A3B8] tabular-nums">
            Accuracy: {percentage}%
          </div>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
            {percentage >= 80
              ? 'Strong mastery of graph traversal, shortest path, and minimum spanning tree algorithms.'
              : percentage >= 50
              ? 'Good foundation! Review the Learning Center lessons or step through the Visualizer for any tricky topics.'
              : 'Keep practicing! Walk through the Learning Center lessons and try the Visualizer step by step.'}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Restart Quiz</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-1">
        <h1 className="font-display text-2xl font-bold text-[#182230] dark:text-[#F1F5F9]">
          Practice Quiz
        </h1>
        <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
          Test your understanding across all seven graph algorithms with instant explanations.
        </p>
      </header>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
          <span>
            Topic: <span className="font-medium text-[#182230] dark:text-[#F1F5F9]">{question.algorithm}</span>
          </span>
          <span className="font-mono font-medium text-[#182230] dark:text-[#F1F5F9] tabular-nums">
            Question {currentIndex + 1} of {total}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#1E293B]">
          <div
            className="h-full rounded-full bg-[#4F46E5] transition-all duration-200"
            style={{ width: `${Math.round(((currentIndex + 1) / total) * 100)}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs dark:border-[#1E293B] dark:bg-[#0F172A] space-y-5">
        <h2 className="font-display text-lg font-semibold leading-snug text-[#182230] dark:text-[#F1F5F9]">
          {question.question}
        </h2>

        <div className="space-y-2.5">
          {question.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === question.correctIndex;

            let cardClass =
              'border-[#E2E8F0] bg-[#FFFFFF] text-[#182230] hover:border-[#4F46E5] hover:bg-[#F5F7FB] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:border-[#6366F1] dark:hover:bg-[#334155]';
            if (hasAnswered) {
              if (isRightOption) {
                cardClass =
                  'border-[#16A34A] bg-[#F0FDF4] text-[#166534] dark:border-[#16A34A] dark:bg-[#052E16] dark:text-[#86EFAC]';
              } else if (isSelected) {
                cardClass =
                  'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B] dark:border-[#DC2626] dark:bg-[#450A0A] dark:text-[#FCA5A5]';
              } else {
                cardClass =
                  'border-[#E2E8F0] bg-[#FFFFFF] text-[#64748B] opacity-75 dark:border-[#1E293B] dark:bg-[#0F172A] dark:text-[#94A3B8]';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                disabled={hasAnswered}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${cardClass}`}
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold opacity-75 pt-0.5">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span>{option}</span>
                </div>

                {hasAnswered && isRightOption && (
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#16A34A] dark:text-[#4ADE80]" aria-label="Correct option" />
                )}
                {hasAnswered && isSelected && !isRightOption && (
                  <XCircle className="h-4.5 w-4.5 shrink-0 text-[#DC2626] dark:text-[#F87171]" aria-label="Incorrect option" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback & Explanation */}
        {hasAnswered && (
          <div
            role="status"
            className={`rounded-xl border p-4 text-sm space-y-1.5 ${
              isCorrect
                ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#166534] dark:border-[#14532D] dark:bg-[#052E16] dark:text-[#86EFAC]'
                : 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#450A0A] dark:text-[#FCA5A5]'
            }`}
          >
            <div className="font-semibold">
              {isCorrect ? 'Correct!' : 'Incorrect'}
            </div>
            <p className="leading-relaxed text-[#182230] dark:text-[#E2E8F0]">
              {question.explanation}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-4 dark:border-[#1E293B]">
          <span className="text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
            Current score: <strong className="font-mono text-[#182230] dark:text-[#F1F5F9]">{score}</strong>
          </span>

          <button
            type="button"
            onClick={handleNext}
            disabled={!hasAnswered}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] whitespace-nowrap"
          >
            <span>{currentIndex + 1 >= total ? 'Finish Quiz' : 'Next Question'}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
