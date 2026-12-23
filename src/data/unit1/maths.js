// ഗണിതം IV, ഭാഗം 1, വരകൾ രൂപങ്ങൾ, pp. 7–18.
// Distances in diagrams are determined by labels or grid intervals, never screen size.
import { choice, truth, local, unit, arrange, match } from './activities';

const shapes = {
  T: ['ത്രികോണം|Triangle', 3],
  C: ['വൃത്തം|Circle', 0],
  S: ['സമചതുരം|Square', 4],
  R: ['നീളവും വീതിയും വ്യത്യസ്തമായ ചതുരം|Non-square rectangle', 4],
};
const sides = (row) => [...row].reduce((sum, key) => sum + shapes[key][1], 0);
const count = (row, key) => [...row].filter((symbol) => symbol === key).length;
const names = Object.keys(shapes);
const cm = 'സെമീ|cm';
function number(text, n, note, diagram) {
  const values = [n, n + 1, n > 0 ? n - 1 : 2, n > 2 ? n - 2 : 3 + n];
  return choice(text, values, note, diagram);
}

function hunt(t, i) {
  const rows = ['TCSRT', 'RSSCTC', 'CTTTCRS', 'SRCRSTCT'];
  const row = rows[i];
  const target = names[i];
  const name = (key) => t(shapes[key][0]);
  const n = count(row, target);
  const curved = count(row, 'C');
  const corners = sides(row);
  const position = [3, 5, 6, 3][i];
  const find = (prompt, key, clue, diagram) =>
    choice(prompt, [key, ...names.filter((k) => k !== key)].map(name), clue, diagram);
  const cycle = ['TC', 'SSR', 'TRC', 'CSRT'][i];
  const pattern = cycle + cycle + cycle[0];
  const four = count(row, 'S') + count(row, 'R');
  const note = t(
    'മൂന്നുമൂലയുള്ളത് ത്രികോണം. നാലു മൂലകളുള്ളവ ചതുരങ്ങൾ.|Triangles have three corners. Rectangles, including squares, have four.'
  );
  const pick = row[position - 1];
  return [
    find(
      t('ഈ രൂപത്തിന്റെ പേര് ഏത്?|Name this shape.'),
      target,
      name(target) + ' · ' + t('മൂലകൾ|Corners') + ' = ' + shapes[target][1],
      target
    ),
    number(
      t('ഈ രൂപത്തിന് എത്ര മൂലകൾ?|How many corners does this shape have?'),
      shapes[pick][1],
      name(pick) + ' · ' + shapes[pick][1],
      pick
    ),
    number(t('എണ്ണൂ|Count') + ' · ' + name(target), n, name(target) + ' × ' + n, row),
    find(
      t(
        'ഇടത്തുനിന്ന് ' +
          position +
          '-ാമത്തെ രൂപം ഏത്?|Which shape is at position ' +
          position +
          ' from the left?'
      ),
      pick,
      position + ' → ' + name(pick),
      row
    ),
    number(
      t('എത്ര രൂപങ്ങൾക്ക് വളഞ്ഞ അതിരുണ്ട്?|How many shapes have a curved boundary?'),
      curved,
      name('C') + ' × ' + curved,
      row
    ),
    truth(
      t('നാലു മൂലയുള്ള രൂപങ്ങളുടെ എണ്ണം|Number of shapes with four corners') +
        ' = ' +
        (four + (i % 2)),
      i % 2 === 0,
      note + ' ' + four,
      row
    ),
    number(
      t(
        'വൃത്തങ്ങൾ മാറ്റിയാൽ എത്ര രൂപങ്ങൾ ബാക്കി?|How many shapes remain if all circles are removed?'
      ),
      row.length - curved,
      row.length + ' − ' + curved + ' = ' + (row.length - curved),
      row
    ),
    find(
      t('ആവർത്തിക്കുന്ന ക്രമത്തിൽ അടുത്തത് ഏത്?|Which shape comes next in the repeating pattern?'),
      cycle[1],
      [...cycle].map(name).join(' → '),
      pattern
    ),
    number(
      t('എല്ലാ രൂപങ്ങളുടെയും മൂലകൾ ആകെ എത്ര?|How many corners altogether?'),
      corners,
      [...row].map((key) => shapes[key][1]).join(' + ') + ' = ' + corners,
      row
    ),
    number(
      t('ഒരു ത്രികോണം കൂടി ചേർത്താൽ ആകെ എത്ര മൂലകൾ?|Add one more triangle. How many corners now?'),
      corners + 3,
      corners + ' + 3 = ' + (corners + 3),
      row
    ),
  ];
}

function measure(t, i) {
  const [w, h, start, end] = [
    [5, 2, 1, 6],
    [8, 4, 2, 9],
    [7, 5, 3, 7],
    [9, 3, 4, 10],
  ][i];
  const label = t(cm);
  const box = { w, h, kind: 'box' };
  const length = end - start;
  const unitText = ' (' + label + ')';
  const opposite = t('ചതുരത്തിൽ എതിർവശങ്ങൾ തുല്യമാണ്.|Opposite sides of a rectangle are equal.');
  const pairs = [w, h, w + h].map((n, j) => [
    t(['നീളം|Length', 'വീതി|Width', 'നീളവും വീതിയും ചേർത്താൽ|Length plus width'][j]),
    n + ' ' + label,
  ]);
  return [
    number(
      t('സ്കെയിലിലെ വരയുടെ നീളമെത്ര?|How long is the line on the ruler?') + unitText,
      length,
      end + ' − ' + start + ' = ' + length,
      { kind: 'ruler', start, end }
    ),
    number(
      t('ചതുരത്തിന്റെ താഴത്തെ വശത്തിന്റെ നീളമെത്ര?|How long is the bottom side?') + unitText,
      w,
      opposite,
      box
    ),
    number(
      t('വലത്തേ വശത്തിന്റെ നീളമെത്ര?|How long is the right side?') + unitText,
      h,
      opposite,
      box
    ),
    choice(
      t('ഈ ചതുരത്തിന് വേണ്ട ഈർക്കിൽ കഷണങ്ങൾ ഏത്?|Which set of sticks makes this rectangle?') +
        unitText,
      [
        [w, h, w, h],
        [w, w, w, h],
        [h, w, h, h],
        [w, w, h, h + 1],
      ].map((a) => a.join(', ')),
      opposite,
      box
    ),
    truth(
      t(
        [
          'ചതുരം തിരിച്ചുവെച്ചാൽ വശങ്ങളുടെ നീളം മാറും.|Turning this card changes its side lengths.',
          'എതിർവശങ്ങളുടെ നീളങ്ങൾ തുല്യമാണ്.|Opposite sides have equal lengths.',
          'ഈ കാർഡിന്റെ എല്ലാ വശവും തുല്യമാണ്.|Every side of this card has the same length.',
          'നീളം വീതിയുടെ മൂന്നിരട്ടിയാണ്.|The length is three times the width.',
        ][i]
      ),
      i % 2 === 1,
      t(
        [
          'തിരിച്ചാലും അളവ് മാറില്ല.|Rotation keeps every length.',
          opposite,
          '7 ഉം 5 ഉം തുല്യമല്ല.|7 and 5 are unequal.',
          '3 × 3 = 9',
        ][i]
      ),
      box
    ),
    number(
      t('നീളം വീതിയെക്കാൾ എത്ര കൂടുതൽ?|How much longer is the long side than the short side?') +
        unitText,
      w - h,
      w + ' − ' + h + ' = ' + (w - h),
      box
    ),
    number(
      t('നീളമുള്ള രണ്ടു വശങ്ങൾക്കായി എത്ര ചരടു വേണം?|How much string covers both long sides?') +
        unitText,
      2 * w,
      w + ' + ' + w + ' = ' + 2 * w,
      box
    ),
    { ...match(t('അളവുകൾ യോജിപ്പിക്കൂ|Match each measurement'), pairs, opposite), diagram: box },
    number(
      t('നാലു വശവും ചുറ്റാൻ എത്ര റിബൺ വേണം?|How much ribbon goes once around all four sides?') +
        unitText,
      2 * (w + h),
      [w, h, w, h].join(' + ') + ' = ' + 2 * (w + h),
      box
    ),
    number(
      t(
        'സ്കെയിലിൽ ' +
          start +
          ' മുതൽ ' +
          w +
          ' ' +
          label +
          ' അളന്നാൽ അവസാന അടയാളം ഏത്?|Start at ' +
          start +
          ' and measure ' +
          w +
          ' cm. At which mark do you stop?'
      ),
      start + w,
      start + ' + ' + w + ' = ' + (start + w)
    ),
  ];
}

function grid(t, i) {
  const [w, h] = [
    [2, 2],
    [3, 2],
    [4, 3],
    [5, 4],
  ][i];
  const board = { kind: 'grid', w, h };
  const interval = t(
    'അടുത്തടുത്ത രണ്ടു കുത്തുകൾക്കിടയിൽ ഒരു യൂണിറ്റ്.|One gap between neighbouring dots is one unit.'
  );
  const note = t('കുത്തുകൾക്കിടയിലെ ഇടവേളകൾ എണ്ണൂ.|Count gaps between dots.');
  const edges = 2 * (w + h);
  return [
    number(
      t(
        'മുകളിലെ വശത്ത് രണ്ടറ്റവും ഉൾപ്പെടെ എത്ര കുത്തുകൾ?|How many dots lie on the top edge, including both ends?'
      ),
      w + 1,
      w + ' + 1 = ' + (w + 1),
      board
    ),
    number(t('മുകളിലെ വശം എത്ര യൂണിറ്റ്?|How many units along the top?'), w, interval, board),
    number(t('ഇടതുവശം എത്ര യൂണിറ്റ്?|How many units along the left?'), h, interval, board),
    truth(
      t('ഈ റബ്ബർബാൻഡ് ഒരു സമചതുരമാണ് ഉണ്ടാക്കിയത്.|The band forms a square.'),
      w === h,
      t('എല്ലാ വശങ്ങളും തുല്യമാണോ എന്നു നോക്കൂ.|Check if all four sides are equal.') +
        ' ' +
        w +
        ' × ' +
        h,
      board
    ),
    number(
      t(
        'മുകളിലെ രണ്ടു മൂലകൾക്കിടയിൽ എത്ര കുത്തുകൾ? മൂലകൾ എണ്ണരുത്.|How many dots are strictly between the top corners?'
      ),
      w - 1,
      w + 1 + ' − 2 = ' + (w - 1),
      board
    ),
    number(
      t(
        'വലതുവശവും താഴത്തെ വശവും ചേർന്ന് എത്ര യൂണിറ്റ്?|How many units along the right and bottom together?'
      ),
      w + h,
      w + ' + ' + h + ' = ' + (w + h),
      board
    ),
    number(
      t('അതിരിലൂടെ ഒരു ചുറ്റ് എത്ര യൂണിറ്റ്?|How many units once around the border?'),
      edges,
      [w, h, w, h].join(' + ') + ' = ' + edges,
      board
    ),
    number(
      t('അതിരിലെ മൂലകൾ ഒഴിച്ചാൽ അതിരിൽ എത്ര കുത്തുകൾ?|How many border dots are not corners?'),
      edges - 4,
      edges + ' − 4 = ' + (edges - 4),
      board
    ),
    number(
      t(
        'അകത്ത് മാത്രം എത്ര കുത്തുകൾ? അതിരിലെ കുത്തുകൾ ഒഴിവാക്കൂ.|How many dots are strictly inside the band?'
      ),
      (w - 1) * (h - 1),
      w - 1 + ' × ' + (h - 1) + ' = ' + (w - 1) * (h - 1),
      board
    ),
    number(
      t(
        'ഉയരം മാറ്റാതെ വലതുവശം ഒരു യൂണിറ്റ് കൂടി നീക്കിയാൽ മുകളിലെ നീളം എത്ര?|Move the right edge one unit further right. What is the new top length?'
      ),
      w + 1,
      note + ' ' + w + ' + 1 = ' + (w + 1),
      board
    ),
  ];
}

function build(t, i) {
  const n = i + 2;
  const edge = [3, 5, 7, 8][i];
  const mixed = 'T'.repeat(n - 1) + 'S'.repeat(n);
  const sticks = sides(mixed);
  const square = { kind: 'box', w: edge, h: edge };
  const label = ' (' + t(cm) + ')';
  const adjacent = { kind: 'tiles', n };
  return [
    number(
      t(
        [
          'സമചതുരത്തിന് എത്ര വശങ്ങൾ?|How many sides does the square have?',
          'ഓരോ വശത്തിനും ഒരു ഈർക്കിൽ വേണം. രണ്ടെണ്ണം വച്ചു. ഇനി എത്ര വേണം?|Two sticks are in place, one per side. How many more are needed?',
          'മുകളിൽ കാണുന്ന വശത്തിന് എതിർവശം എത്ര സെമീ?|How long in cm is the side opposite the top?',
          'ഒരു വശത്തിന് രണ്ടു തുല്യ കഷണങ്ങൾ വേണം. ഓരോന്നിനും എത്ര സെമീ?|Two equal pieces make one side. How many cm per piece?',
        ][i]
      ),
      [4, 2, 7, 4][i],
      t(
        [
          'സമചതുരത്തിന് തുല്യമായ നാല് വശങ്ങളുണ്ട്.|A square has four equal sides.',
          '4 − 2 = 2',
          '7 = 7',
          '8 ÷ 2 = 4',
        ][i]
      ),
      square
    ),
    number(
      t(
        'വേർപെട്ട ഈ സമചതുരങ്ങൾക്കു വേണ്ട ആകെ ഈർക്കിലുകൾ?|How many sticks for these separate squares?'
      ),
      4 * n,
      n + ' × 4 = ' + 4 * n,
      'S'.repeat(n)
    ),
    number(
      t(
        'വേർപെട്ട ഈ ത്രികോണങ്ങൾക്ക് എത്ര ഈർക്കിലുകൾ വേണം?|How many sticks for these separate triangles?'
      ),
      3 * n,
      n + ' × 3 = ' + 3 * n,
      'T'.repeat(n)
    ),
    number(
      t(
        'എല്ലാ രൂപങ്ങൾക്കും കൂടി എത്ര ഈർക്കിലുകൾ? ഓരോ വശത്തിനും ഒന്ന്.|How many sticks for all these shapes, one per side?'
      ),
      sticks,
      n - 1 + ' × 3 + ' + n + ' × 4 = ' + sticks,
      mixed
    ),
    number(
      t('എല്ലാ വശങ്ങളുടെയും നീളം കൂട്ടൂ.|Add the lengths of all sides.') + label,
      4 * edge,
      edge + ' × 4 = ' + 4 * edge,
      square
    ),
    number(
      t(
        'ഓരോ വശവും ഒരു സെമീ കൂട്ടിയാൽ ആകെ നീളമെത്ര?|Increase each side by 1 cm. What is the new total length?'
      ) + label,
      4 * (edge + 1),
      edge + 1 + ' × 4 = ' + 4 * (edge + 1),
      square
    ),
    truth(
      t(
        [
          'സമചതുരത്തിന്റെ നാല് വശങ്ങളും തുല്യമാണ്.|All four sides of a square are equal.',
          'രണ്ടു വശങ്ങൾ ചേർന്നാൽ 15 സെമീ കിട്ടും.|Two sides together measure 15 cm.',
          'നാല് വശങ്ങൾക്ക് 28 സെമീ ചരടു മതി.|28 cm of string covers all four edges.',
          'മൂന്ന് വശങ്ങൾക്ക് 16 സെമീ ചരടു മതി.|16 cm of string covers three edges.',
        ][i]
      ),
      i % 2 === 0,
      ['3 = 3 = 3 = 3', '5 + 5 = 10', '7 × 4 = 28', '8 × 3 = 24'][i],
      square
    ),
    number(
      t(
        'നിരയിലെ അടുത്തടുത്ത സമചതുരങ്ങൾ പങ്കിടുന്ന വശങ്ങൾ എത്ര?|How many sides are shared between neighbouring squares?'
      ),
      n - 1,
      n + ' − 1 = ' + (n - 1),
      adjacent
    ),
    number(
      t(
        'പങ്കിടുന്ന വശത്തിന് ഒറ്റ ഈർക്കിൽ മതി. ആകെ എത്ര വേണം?|Use one stick per shared side. How many sticks altogether?'
      ),
      3 * n + 1,
      '4 + ' + (n - 1) + ' × 3 = ' + (3 * n + 1),
      adjacent
    ),
    number(
      t(
        'ഇതേ നിരയിൽ ഒരു സമചതുരം കൂടി ചേർത്താൽ ആകെ ഈർക്കിലുകൾ എത്ര?|Extend the row by one square. How many sticks in total?'
      ),
      3 * n + 4,
      3 * n + 1 + ' + 3 = ' + (3 * n + 4),
      adjacent
    ),
  ];
}

// The final four stops combine the textbook's object hunt, cube net, tangram
// and pattern challenges with the construction skills practised on the boards.
function puzzles(t, i) {
  const pick = (text, answers, note, diagram) => choice(t(text), answers.map(t), t(note), diagram);
  const ask = (text, n, note, diagram) => number(t(text), n, t(note), diagram);
  const link = (title, pairs) =>
    match(
      t(title),
      pairs.map((p) => p.map(t)),
      t('ഓരോ വസ്തുവിന്റെയും പരന്ന മുഖം ശ്രദ്ധിക്കൂ.|Look at the flat faces of each object.')
    );
  const order = (title, steps, note) => arrange(t(title), steps.map(t), t(note));
  const tf = (text, valid, note) => truth(t(text), valid, t(note));
  const figures = [
    'വൃത്തം|Circle',
    'ത്രികോണം|Triangle',
    'സമചതുരം|Square',
    'നീണ്ട ചതുരം|Long rectangle',
  ];
  const faces = [
    'സമചതുരം|Square',
    'വൃത്തം|Circle',
    'ത്രികോണം|Triangle',
    'നീണ്ട ചതുരം|Long rectangle',
  ];
  if (i === 0)
    return [
      pick(
        'നാണയത്തിന്റെ മുഖം കടലാസിൽ വരച്ചാൽ?|Trace a coin. Which shape appears?',
        figures,
        'നാണയത്തിന്റെ അതിര് വളഞ്ഞതാണ്.|The coin has a round outline.'
      ),
      pick(
        'പകിടയുടെ ഒരു മുഖത്തിന്റെ ആകൃതി?|What is the shape of one face of a regular die?',
        faces,
        'പകിടയുടെ മുഖങ്ങൾ സമചതുരങ്ങളാണ്.|A cube has square faces.'
      ),
      pick(
        'സാധാരണ വാതിലിന്റെ മുൻഭാഗം ഏതു രൂപം?|What is the outline of a typical tall door?',
        [figures[3], ...figures.slice(0, 3)],
        'നീളവും വീതിയും വ്യത്യസ്തമാണ്.|The long and short sides differ.'
      ),
      ask(
        'ഒരു സിലിണ്ടർ ആകൃതിയുള്ള ടിന്നിന് എത്ര വൃത്താകൃതിയിലുള്ള പരന്ന മുഖങ്ങൾ?|How many flat circular faces on a closed cylindrical tin?',
        2,
        'മുകളിലും താഴെയും ഓരോ വൃത്തം.|One circle at each end.'
      ),
      tf(
        'പന്തിന് പരന്ന മുഖമുണ്ട്.|A ball has a flat face.',
        false,
        'ഗോളത്തിന്റെ ഉപരിതലം വളഞ്ഞതാണ്.|The surface of a sphere is curved.'
      ),
      pick(
        'കൂർത്ത തൊപ്പിപോലുള്ള കോണിന്റെ അടിഭാഗം ഏതു രൂപം?|What shape is the base of a circular cone?',
        figures,
        'അടിവശത്തെ വട്ടം ശ്രദ്ധിക്കൂ.|The cone has a round base.'
      ),
      link('വസ്തുവും മുഖവും|Objects and faces', [
        ['പകിട|Die', 'സമചതുരം|Square'],
        ['നാണയം|Coin', 'വൃത്തം|Circle'],
        ['നീണ്ട പോസ്റ്റ്കാർഡ്|Long postcard', 'നീണ്ട ചതുരം|Long rectangle'],
      ]),
      ask(
        'ഒരു ത്രികോണത്തിനും ഒരു സമചതുരത്തിനും കൂടി എത്ര മൂലകൾ?|How many corners on a triangle and a square together?',
        7,
        '3 + 4 = 7',
        'TS'
      ),
      pick(
        'വളഞ്ഞ അതിരുള്ള രൂപം മാത്രം തിരഞ്ഞെടുക്കൂ.|Pick the only shape with a curved boundary.',
        figures,
        'വൃത്തത്തിനാണ് വളഞ്ഞ അതിരുള്ളത്.|A circle has a curved boundary.',
        'TSCR'
      ),
      order(
        'ചതുരക്കാർഡ് വരയ്ക്കുന്ന ക്രമം|Trace a rectangular card',
        [
          'കാർഡ് കടലാസിൽ വയ്ക്കൂ|Place the card on paper',
          'അരികിലൂടെ വരയ്ക്കൂ|Trace its edges',
          'കാർഡ് മാറ്റൂ|Lift the card',
        ],
        'വര പൂർത്തിയാകുംവരെ കാർഡ് അനക്കരുത്.|Keep the card still until you finish tracing.'
      ),
    ];
  if (i === 1)
    return [
      ask(
        'ഈ ഘനത്തിന്റെ വിരിച്ച രൂപത്തിൽ എത്ര സമചതുരങ്ങൾ?|How many squares in this cube net?',
        6,
        '4 + 2 = 6',
        'net'
      ),
      pick(
        'ഇത് മടക്കിയാൽ കിട്ടുന്നതെന്ത്?|Which solid does this net make?',
        ['ഘനം|Cube', 'ഗോളം|Sphere', 'കോൺ|Cone'],
        'സമചതുരങ്ങൾ ആറ് മുഖങ്ങളാകുന്നു.|The six squares become faces.',
        'net'
      ),
      ask(
        'തിരശ്ചീനമായി ഏറ്റവും നീണ്ട നിരയിൽ എത്ര സമചതുരങ്ങൾ?|How many squares in the longest horizontal row?',
        4,
        'നടുനിരയിലെ നാലെണ്ണം എണ്ണൂ.|Count the four in the middle row.',
        'net'
      ),
      ask(
        'നടുനിരയ്ക്കു പുറത്ത് എത്ര സമചതുരങ്ങൾ?|How many squares lie outside the middle row?',
        2,
        '1 + 1 = 2',
        'net'
      ),
      tf(
        'ഘനത്തിന്റെ എല്ലാ മുഖങ്ങളും ഒരേ വലുപ്പമുള്ള സമചതുരങ്ങളാണ്.|A cube has equally sized square faces.',
        true,
        'ആറു മുഖങ്ങൾക്കും ഒരേ അളവാണ്.|All six faces match in size.'
      ),
      ask(
        'ഇതുപോലുള്ള രണ്ടു ഘനങ്ങൾക്ക് ആകെ എത്ര മുഖങ്ങൾ?|How many faces on two separate cubes?',
        12,
        '6 × 2 = 12',
        'net'
      ),
      ask(
        'ഘനത്തിന്റെ ഒരു മുഖത്തിന് 4 സെമീ വശമുണ്ട്. അതിന്റെ അരികുകൾ ചേർത്താൽ എത്ര സെമീ?|One square face has side 4 cm. How far around that face in cm?',
        16,
        '4 + 4 + 4 + 4 = 16'
      ),
      ask(
        'ഒരു സമചതുരം മാറ്റിയാൽ ഘനത്തിന്റെ എത്ര മുഖങ്ങൾ മറയ്ക്കാനാകും?|Remove one square. How many cube faces could the remaining pieces cover?',
        5,
        '6 − 1 = 5',
        'net'
      ),
      ask(
        'മൂന്നു ഘനങ്ങളുടെ എല്ലാ മുഖങ്ങൾക്കും ഓരോ സ്റ്റിക്കർ വേണം. ആകെ എത്ര?|One sticker per face on three separate cubes. How many stickers?',
        18,
        '3 × 6 = 18'
      ),
      order(
        'കടലാസ് ഘനം ഉണ്ടാക്കാം|Make a paper cube',
        [
          'വിരിച്ച രൂപം വരയ്ക്കൂ|Draw the net',
          'പുറത്തെ അതിരിലൂടെ വെട്ടൂ|Cut around its outside',
          'വരകളിൽ മടക്കൂ|Fold along the lines',
          'അരികുകൾ ഒട്ടിക്കൂ|Join the edges',
        ],
        'ആദ്യം പരന്ന രൂപം, പിന്നെ മടക്കി ഘനം.|Fold the flat net into a solid.'
      ),
    ];
  if (i === 2)
    return [
      ask('ടാൻഗ്രാമിലെ ആകെ കഷണങ്ങൾ?|How many pieces in a tangram?', 7, '5 + 1 + 1 = 7', 'tangram'),
      ask('ഇതിൽ എത്ര ത്രികോണങ്ങൾ?|How many triangular pieces?', 5, '2 + 1 + 2 = 5', 'tangram'),
      ask(
        'നാലു വശങ്ങളുള്ള കഷണങ്ങൾ എത്ര?|How many four-sided pieces?',
        2,
        'ഒരു സമചതുരവും ഒരു ചരിഞ്ഞ രൂപവും.|One square and one slanted piece.',
        'tangram'
      ),
      ask(
        'ഒരേ വലുപ്പമുള്ള വലിയ ത്രികോണങ്ങൾ എത്ര?|How many large triangles of the same size?',
        2,
        'ഏറ്റവും വലിയ രണ്ടെണ്ണം ഒരേ വലുപ്പമാണ്.|The two largest pieces are equal.',
        'tangram'
      ),
      tf(
        'ഏഴ് ടാൻഗ്രാം കഷണങ്ങളും ത്രികോണങ്ങളാണ്.|All seven tangram pieces are triangles.',
        false,
        'അഞ്ചെണ്ണം മാത്രമാണ് ത്രികോണങ്ങൾ.|Only five are triangles.'
      ),
      ask(
        'എല്ലാ ത്രികോണങ്ങൾക്കും കൂടി എത്ര മൂലകൾ?|How many corners on all the triangular pieces together?',
        15,
        '5 × 3 = 15',
        'tangram'
      ),
      ask(
        'എല്ലാ കഷണങ്ങളുടെയും വശങ്ങൾ വേർതിരിച്ച് എണ്ണിയാൽ എത്ര?|Count the sides of all the separate pieces.',
        23,
        '5 × 3 + 2 × 4 = 23',
        'tangram'
      ),
      ask(
        'രണ്ട് ടാൻഗ്രാം സെറ്റുകളിലെ ത്രികോണങ്ങൾ എത്ര?|How many triangles in two tangram sets?',
        10,
        '5 + 5 = 10',
        'tangram'
      ),
      pick(
        'തുല്യമായ രണ്ട് ചരിഞ്ഞ പകുതികളായി സമചതുരം മുറിക്കാൻ ഏതൊക്കെ മൂലകൾ യോജിപ്പിക്കണം?|Which corners do you join to split a square into two triangles?',
        ['എതിർമൂലകൾ|Opposite corners', 'അടുത്ത മൂലകൾ|Adjacent corners', 'ഒരേ മൂല|The same corner'],
        'എതിർമൂലകളെ യോജിപ്പിക്കുന്ന വര രണ്ടു ത്രികോണങ്ങൾ നൽകും.|A diagonal makes two triangles.'
      ),
      ask(
        'ഒരു സെറ്റിലെ രണ്ടു ചെറിയ ത്രികോണങ്ങൾ മാറ്റി. എത്ര ത്രികോണങ്ങൾ ബാക്കി?|Remove two small triangles. How many triangles remain?',
        3,
        '5 − 2 = 3',
        'tangram'
      ),
    ];
  return [
    pick(
      'എതിർവശങ്ങൾ തുല്യമാകാൻ അടുത്തടുത്ത വശങ്ങളുടെ ശരിയായ ക്രമം ഏത്?|Which list gives equal opposite sides in order around a rectangle?',
      ['5, 8, 5, 8', '5, 5, 8, 8', '5, 8, 6, 7', '8, 8, 5, 8'],
      'ഒന്നും മൂന്നും, രണ്ടും നാലും തുല്യമാകണം.|The first matches the third, the second matches the fourth.'
    ),
    pick(
      'സമചതുരം ഉണ്ടാക്കാൻ ഏതു നീളങ്ങൾ എടുക്കണം?|Which lengths can form a square?',
      ['6, 6, 6, 6', '4, 6, 4, 6', '6, 6, 6, 5'],
      'എല്ലാ വശവും തുല്യമാകണം.|All four sides must match.'
    ),
    ask(
      '8 സെമീ വശമുള്ള സമചതുരത്തിനു പകരം 4 സെമീ വശമുള്ള എത്ര സമചതുരങ്ങൾ നിരത്തിയാൽ അതേ സ്ഥലം മൂടാം?|How many 4 cm squares tile an 8 cm square?',
      4,
      'രണ്ടു നിരകളിൽ രണ്ടെണ്ണം വീതം.|Two rows of two.'
    ),
    ask(
      'ഒരു സമചതുരം തീർക്കാൻ 24 സെമീ ചരടെടുത്തു. ഒരു വശം എത്ര സെമീ?|A square uses 24 cm of string. How long is one side in cm?',
      6,
      '24 ÷ 4 = 6'
    ),
    tf(
      'നാല് വശങ്ങളുള്ള എല്ലാ രൂപങ്ങളും സമചതുരമാണ്.|Every four-sided shape is a square.',
      false,
      'നാലു വശങ്ങളും തുല്യമാകണമെന്നില്ല.|Four sides need not all be equal.'
    ),
    ask(
      'വേർപെട്ട രണ്ടു ചതുരങ്ങൾ ഉണ്ടാക്കാൻ ആകെ 8 ഈർക്കിലുകൾ. ഒരു വശം പങ്കിട്ടാൽ എത്ര മതി?|Two separate rectangles need eight sticks. Share one side. How many now?',
      7,
      '8 − 1 = 7',
      { kind: 'tiles', n: 2 }
    ),
    ask(
      '5 കുത്തുകൾ ഒരു സെമീ ഇടവിട്ട് ഒരേ വരിയിൽ. ആദ്യത്തേതിൽനിന്ന് അവസാനത്തേതിലേക്ക് എത്ര സെമീ?|Five dots are spaced 1 cm apart in a line. How many cm from first to last?',
      4,
      '5 − 1 = 4'
    ),
    pick(
      'രൂപങ്ങൾ ആവർത്തിക്കുന്നു. അടുത്ത രൂപം ഏത്?|The shapes repeat. What comes next?',
      [figures[1], figures[0], figures[2]],
      '○ □ △  ○ □ △',
      'CSTCS'
    ),
    ask(
      'നാലു വശങ്ങൾക്കും കൂടി 26 സെമീ. നീളം 8 സെമീ. വീതി എത്ര സെമീ?|A rectangle measures 26 cm around. Its length is 8 cm. Find its width in cm.',
      5,
      '(26 − 8 − 8) ÷ 2 = 5'
    ),
    ask(
      '3 സമചതുരങ്ങളും 2 ത്രികോണങ്ങളും വേർതിരിച്ച് ഉണ്ടാക്കാൻ എത്ര ഈർക്കിലുകൾ?|Make three separate squares and two triangles. How many sticks?',
      18,
      '3 × 4 + 2 × 3 = 18',
      'STSTS'
    ),
  ];
}

const sections = [hunt, measure, grid, build, puzzles];
const subtitles = [
  [
    'രൂപങ്ങൾ തിരിച്ചറിയാം|Name the shapes',
    'വശങ്ങളും മൂലകളും|Sides and corners',
    'ചിത്രത്തിലെ ക്രമം|Picture patterns',
    'രൂപങ്ങൾ ചേർക്കാം|Combine shapes',
  ],
  [
    'സ്കെയിൽ വായിക്കാം|Read a ruler',
    'എതിർവശങ്ങൾ|Opposite sides',
    'അളവുകൾ താരതമ്യം ചെയ്യാം|Compare lengths',
    'ചുറ്റും അളക്കാം|Around a card',
  ],
  [
    'കുത്തും ഇടവേളയും|Dots and gaps',
    'റബ്ബർബാൻഡ് ചതുരം|Band rectangles',
    'അകത്തും പുറത്തും|Inside and outside',
    'വശം നീട്ടാം|Stretch a side',
  ],
  [
    'ഈർക്കിൽ രൂപങ്ങൾ|Stick shapes',
    'തുല്യവശങ്ങൾ|Equal sides',
    'വശം പങ്കിടാം|Shared edges',
    'ചതുരങ്ങളുടെ നിര|Rows of squares',
  ],
  [
    'ചുറ്റുമുള്ള രൂപങ്ങൾ|Everyday shapes',
    'ഘനം മടക്കാം|Fold a cube',
    'ടാൻഗ്രാം|Tangram',
    'രൂപപ്പുതിരുകൾ|Shape challenge',
  ],
];
const lessons = sections.flatMap((make, section) =>
  subtitles[section].map((name, i) => [name, make, i])
);
export const maths = unit('maths', 'വരകൾ രൂപങ്ങൾ|Lines and Shapes', lessons, ([, make, i], _, en) =>
  make((value) => local(value, en), i)
);
