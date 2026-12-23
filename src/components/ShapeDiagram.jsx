import React from 'react';

const inks = ['#6851b4', '#288474', '#c6740f', '#b74271'];
const fills = ['#dcd0ff', '#9be7cc', '#ffdb84', '#ffc1d6'];
const tiles = {
  C: <circle r="19" />,
  T: <path d="M0 -21L21 17H-21Z" />,
  S: <rect x="-18" y="-18" width="36" height="36" />,
  R: <rect x="-23" y="-13" width="46" height="26" />,
};
function Drawing({ value, en }) {
  if (value === 'net')
    return [
      [1, 0],
      [0, 1],
      [1, 1],
      [2, 1],
      [3, 1],
      [1, 2],
    ].map(([x, y], i) => (
      <rect key={i} x={92 + 34 * x} y={5 + 34 * y} width="34" height="34" fill={fills[i % 4]} />
    ));
  if (value === 'tangram')
    return [
      '8,30 68,30 8,90',
      '78,30 138,30 78,90',
      '148,48 190,48 148,90',
      '200,60 230,60 200,90',
      '240,60 270,60 240,90',
      '204,9 234,9 234,39 204,39',
      '273,9 303,9 273,39 243,39',
    ].map((points, i) => (
      <polygon key={i} points={points} fill={fills[i % 4]} stroke={inks[i % 4]} />
    ));
  if (typeof value === 'string') {
    const step = Math.min(60, 310 / value.length);
    return [...value].map((key, i) => (
      <g
        key={i}
        transform={
          'translate(' +
          (160 + (i - (value.length - 1) / 2) * step) +
          ' 33) scale(' +
          step / 60 +
          ')'
        }
        fill={fills[i % 4]}
        stroke={inks[i % 4]}
      >
        {tiles[key]}
      </g>
    ));
  }
  const { kind, w, h, n, start, end } = value;
  if (kind === 'tiles')
    return Array.from({ length: n }, (_, i) => (
      <rect key={i} x={160 + 42 * (i - n / 2)} y="12" width="42" height="42" fill={fills[i % 4]} />
    ));
  if (kind === 'ruler')
    return (
      <>
        <rect x="6" y="45" width="308" height="47" rx="6" fill="#ffe3a3" />
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i} transform={'translate(' + (20 + i * 28) + ' 0)'}>
            <path d="M0 45v17" />
            <text y="82">{i}</text>
          </g>
        ))}
        <path
          d={'M' + (20 + start * 28) + ' 45v-20h' + (end - start) * 28 + 'v20'}
          stroke="#7645b0"
          strokeWidth="4"
          fill="none"
        />
      </>
    );
  if (kind === 'grid')
    return (
      <g transform={'translate(' + (160 - w * 11) + ' ' + (56 - h * 11) + ')'}>
        <rect
          width={w * 22}
          height={h * 22}
          rx="2"
          fill="#b1f0db"
          stroke="#178768"
          strokeWidth="4"
        />
        {Array.from({ length: (w + 1) * (h + 1) }, (_, i) => (
          <circle
            key={i}
            r="3.5"
            cx={22 * (i % (w + 1))}
            cy={22 * Math.floor(i / (w + 1))}
            fill="#382e5a"
            stroke="white"
            strokeWidth="1"
          />
        ))}
      </g>
    );
  const scale = Math.min(184 / w, 68 / h);
  const height = h * scale,
    width = w * scale,
    label = en ? ' cm' : ' സെമീ';
  return (
    <>
      <rect x={160 - width / 2} y={66 - height / 2} width={width} height={height} fill="#dcd0ff" />
      <text x="160" y={55 - height / 2}>
        {w}
        {label}
      </text>
      <text x={125 - width / 2} y="71">
        {h}
        {label}
      </text>
    </>
  );
}

export default function ShapeDiagram({ question, english }) {
  const value = question.diagram;
  if (!value) return null;
  const short =
    value.kind === 'tiles' || (typeof value === 'string' && !['net', 'tangram'].includes(value));
  return (
    <svg
      role="img"
      aria-label={english ? 'Geometry diagram' : 'രൂപചിത്രം'}
      viewBox={'0 0 320 ' + (short ? 66 : 112)}
      className="unit-diagram"
      stroke="#45386f"
      strokeWidth="2"
      strokeLinejoin="round"
      textAnchor="middle"
    >
      <Drawing value={value} en={english} />
    </svg>
  );
}
