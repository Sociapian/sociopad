import React from 'react';
import { Star, Rocket, Globe, Sparkles, Gamepad2, Trophy } from 'lucide-react';

export default function FloatingDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-30">
      <Star className="animate-float-slow absolute top-24 left-[4%] h-9 w-9 text-[#d20c0c] fill-current" />
      <Rocket className="animate-float-reverse absolute top-32 right-[5%] h-9 w-9 text-zinc-500" />
      <Globe className="animate-float-reverse absolute top-[48%] left-[2%] h-9 w-9 text-zinc-600" />
      <Sparkles className="animate-float-slow absolute top-[56%] right-[3%] h-8 w-8 text-[#d20c0c]" />
      <Gamepad2 className="animate-float-slow absolute bottom-24 left-[6%] h-8 w-8 text-zinc-500" />
      <Trophy className="animate-float-reverse absolute bottom-28 right-[6%] h-8 w-8 text-[#d20c0c]" />
    </div>
  );
}
