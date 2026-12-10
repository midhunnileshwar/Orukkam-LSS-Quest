import React, { useRef, useEffect } from 'react';
import { Zap } from 'lucide-react';
import { MAX_ENERGY } from '../utils/energy';
import './energy.css';

export default function EnergyMeter({ energy, english }) {
  const prev = useRef(energy);
  useEffect(() => {
    prev.current = energy;
  }, [energy]);
  return (
    <div
      className="energy-meter"
      role="meter"
      aria-label={english ? 'Energy' : 'ഊർജ്ജം'}
      aria-valuemin={0}
      aria-valuemax={MAX_ENERGY}
      aria-valuenow={energy}
    >
      <Zap size={16} fill="currentColor" aria-hidden="true" />
      <span className="energy-cells" aria-hidden="true">
        {Array.from({ length: MAX_ENERGY }, (_, i) => {
          const charged = i < energy;
          const change =
            charged && i >= prev.current ? ' gain' : !charged && i < prev.current ? ' loss' : '';
          return <i key={i + '-' + charged} className={(charged ? 'charged' : 'empty') + change} />;
        })}
      </span>
      <b>
        {energy}/{MAX_ENERGY}
      </b>
    </div>
  );
}
