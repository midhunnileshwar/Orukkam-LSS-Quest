import React from 'react';
import { Check, X } from 'lucide-react';

export default function GearButton({ option, text, isSelected, result, onClick, disabled }) {
  const state = isSelected ? result || 'selected' : 'idle';
  return (
    <button
      className={'answer-tile answer-' + state}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={isSelected}
    >
      <span className="answer-key">
        {result === 'correct' ? <Check /> : result === 'wrong' ? <X /> : option}
      </span>
      <span>{text}</span>
    </button>
  );
}
