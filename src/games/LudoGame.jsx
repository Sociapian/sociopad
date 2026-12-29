import React, { useState } from 'react';
import { Dices, RotateCcw, Trophy } from 'lucide-react';
import { sfx } from '../utils/sound';

const TRACK_LEN = 24;

export default function LudoGame({ item, onScore }) {
  const [p1, setP1] = useState(0);
  const [cpu, setCpu] = useState(0);
  const [dice, setDice] = useState(null);
  const [turn, setTurn] = useState('p1');
  const [winner, setWinner] = useState(null);
  const [log, setLog] = useState('Your turn! Roll the dice.');

  const rollDice = () => {
    if (winner || turn !== 'p1') return;
    const roll = Math.floor(Math.random() * 6) + 1;
    setDice(roll);
    sfx.click();

    const nextP1 = Math.min(TRACK_LEN, p1 + roll);
    setP1(nextP1);
    if (nextP1 >= TRACK_LEN) {
      setWinner('You');
      setLog('You reached the finish tile first!');
      sfx.win();
      onScore(item.id, 250);
      return;
    }

    setTurn('cpu');
    setLog(`You rolled ${roll}! CPU is rolling...`);

    setTimeout(() => {
      const cpuRoll = Math.floor(Math.random() * 6) + 1;
      setDice(cpuRoll);
      sfx.click();
      setCpu((prev) => {
        const nextCpu = Math.min(TRACK_LEN, prev + cpuRoll);
        if (nextCpu >= TRACK_LEN) {
          setWinner('CPU');
          setLog(`CPU rolled ${cpuRoll} and won! Try again.`);
          sfx.hit();
        } else {
          setLog(`CPU rolled ${cpuRoll}. Your turn!`);
          setTurn('p1');
        }
        return nextCpu;
      });
    }, 750);
  };

  const reset = () => {
    setP1(0);
    setCpu(0);
    setDice(null);
    setTurn('p1');
    setWinner(null);
    setLog('Your turn! Roll the dice.');
    sfx.click();
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center p-5">
      <p className="mb-4 rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold text-[#F5C518]">
        {log}
      </p>

      {/* 25-tile Mini Ludo Race Board */}
      <div className="grid grid-cols-5 gap-2 rounded-3xl bg-white/10 p-3 border-4 border-[#F5C518]">
        {Array.from({ length: TRACK_LEN + 1 }).map((_, idx) => {
          const hasP1 = p1 === idx;
          const hasCpu = cpu === idx;
          const isFinish = idx === TRACK_LEN;
          return (
            <div
              key={idx}
              className={`flex h-12 w-12 sm:h-14 sm:w-14 flex-col items-center justify-center rounded-xl text-xs font-extrabold border ${
                isFinish
                  ? 'bg-[#F5C518] text-[#330072] border-white'
                  : 'bg-[#280559] text-purple-200 border-white/15'
              }`}
            >
              <span>{isFinish ? '🏁' : idx === 0 ? 'START' : idx}</span>
              <div className="flex gap-1 text-base leading-none">
                {hasP1 && <span>🟢</span>}
                {hasCpu && <span>🔴</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center gap-4">
        {winner ? (
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-[#2BB656] px-6 py-3 text-base font-extrabold text-white shadow-lg cursor-pointer"
          >
            <Trophy className="h-5 w-5" />
            {winner} Won! Play Again
          </button>
        ) : (
          <button
            onClick={rollDice}
            disabled={turn !== 'p1'}
            className="inline-flex items-center gap-2 rounded-full bg-[#F5C518] px-6 py-3 text-base font-extrabold text-[#330072] shadow-lg hover:brightness-105 disabled:opacity-50 cursor-pointer"
          >
            <Dices className="h-5 w-5" />
            {dice ? `Roll Dice (Last: ${dice})` : 'Roll Dice'}
          </button>
        )}

        <button
          onClick={reset}
          aria-label="Reset Ludo"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
