import React, { useState } from 'react';
import { Award, RotateCcw } from 'lucide-react';
import { sfx } from '../utils/sound';
import { getItemThumbnail } from '../utils/thumbnails';

export default function QuizEngine({ item, onScore }) {
  const questions = item.questions || [];
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[idx];

  const handleChoose = (optIdx) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const isCorrect = optIdx === current.answer;
    if (isCorrect) {
      sfx.score();
      setCorrectCount((c) => c + 1);
    } else {
      sfx.hit();
    }

    setTimeout(() => {
      if (idx + 1 < questions.length) {
        setIdx((i) => i + 1);
        setSelected(null);
      } else {
        const finalCorrect = correctCount + (isCorrect ? 1 : 0);
        setFinished(true);
        sfx.win();
        onScore(item.id, finalCorrect * 100);
      }
    }, 900);
  };

  const restart = () => {
    setIdx(0);
    setSelected(null);
    setCorrectCount(0);
    setFinished(false);
    sfx.click();
  };

  if (finished) {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#F5C518] text-5xl text-[#330072] shadow-xl">
          <Award className="h-12 w-12" />
        </div>
        <h3 className="mt-4 text-2xl font-extrabold text-white">Quiz Complete!</h3>
        <p className="mt-1 text-lg font-bold text-[#F5C518]">
          You scored {correctCount} / {questions.length} ({correctCount * 100} pts)
        </p>
        <button
          onClick={restart}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2BB656] px-6 py-2.5 font-extrabold text-white shadow-lg hover:brightness-110 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-lg p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between text-xs sm:text-sm font-bold text-zinc-300">
        <span>
          Question {idx + 1} of {questions.length}
        </span>
        <span className="rounded-full bg-[#d20c0c] px-3 py-0.5 text-white">
          Score: {correctCount * 100}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-5 h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full bg-[#d20c0c] transition-all duration-300"
          style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="rounded-3xl bg-zinc-900 p-4 sm:p-5 border-2 border-[#d20c0c]">
        <img
          src={getItemThumbnail(item)}
          alt={item.title}
          className="mb-3 h-36 w-full rounded-2xl object-cover border-2 border-[#d20c0c] shadow-md"
        />
        <h3 className="text-lg sm:text-xl font-extrabold text-white">{current.q}</h3>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5">
        {current.options.map((opt, oIdx) => {
          let style = 'bg-zinc-900 text-white hover:bg-zinc-800 border-2 border-zinc-700 hover:border-[#d20c0c]';
          if (selected !== null) {
            if (oIdx === current.answer) {
              style = 'bg-[#2BB656] text-white border-2 border-white';
            } else if (oIdx === selected) {
              style = 'bg-red-500 text-white border-2 border-white';
            } else {
              style = 'bg-white/40 text-white/70 border-2 border-transparent';
            }
          }
          return (
            <button
              key={opt}
              onClick={() => handleChoose(oIdx)}
              className={`rounded-2xl px-4 py-3 text-left text-sm sm:text-base font-bold transition cursor-pointer ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
