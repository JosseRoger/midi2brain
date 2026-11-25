'use strict';
// Gymnopédie No. 1 ("Lent et douloureux"), Erik Satie (1888). Notes from the Mutopia Project edition (Evin Robertson,
// 2014, public domain), typeset after the Dover reprint of the original, converted bar by bar from its MIDI file.
// The edition writes the repeat as two endings; here it is played out in full: bars 1–39, then 1–31 again with the
// second ending, 78 bars as in the original print. The left hand plays the bass note and the chord on beat 2 (the
// middle staff voice); in the last bar of each ending's phrase (37 / 76) the right hand takes the small chords under
// its held note while the left hand walks E–B–E. Where the melody holds F#4 (bars 9–12) the chords leave their F#4 out
// (one key, one note).
(() => {
  // left hand: the bass note held for the bar, the chord on beat 2
  const lh = (bass, chord) => `${bass}:h. | r:q ${chord}:h`;
  const G = lh('G2', 'B3+D4+F#4'), D = lh('D2', 'A3+C#4+F#4');
  const G_ = lh('G2', 'B3+D4'), D_ = lh('D2', 'A3+C#4'); // without the F#4 the melody is holding

  // the bars as written in the score: [right hand, left hand, extras]
  const B = [
    ['', G, { dyn: 'pp', chord: 'Gmaj7' }], // 1
    ['', D, { chord: 'Dmaj7' }], // 2
    ['', G, { chord: 'Gmaj7' }], // 3
    ['', D, { chord: 'Dmaj7' }], // 4
    ['r:q F#5 A5', G, { chord: 'Gmaj7' }], // 5
    ['G5:q F#5 C#5', D, { chord: 'Dmaj7' }], // 6
    ['B4:q C#5 D5', G, { chord: 'Gmaj7' }], // 7
    ['A4:h.', D, { chord: 'Dmaj7' }], // 8
    ['F#4:h.~', G_, { dyn: 'f', chord: 'Gmaj7' }], // 9
    ['F#4:h.~', D_, { chord: 'Dmaj7' }], // 10
    ['F#4:h.~', G_, { chord: 'Gmaj7' }], // 11
    ['F#4:h.', D_, { chord: 'Dmaj7' }], // 12
    ['r:q F#5 A5', G, { dyn: 'pp', chord: 'Gmaj7' }], // 13
    ['G5:q F#5 C#5', D, { chord: 'Dmaj7' }], // 14
    ['B4:q C#5 D5', G, { chord: 'Gmaj7' }], // 15
    ['A4:h.', D, { chord: 'Dmaj7' }], // 16
    ['C#5:h.', lh('F#2', 'A3+C#4+F#4'), { chord: 'F#m' }], // 17
    ['F#5:h.', lh('B1', 'B3+D4+F#4'), { chord: 'Bm' }], // 18
    ['E4:h.~', lh('E2', 'G3+B3'), { chord: 'Em' }], // 19
    ['E4:h.~', lh('E2', 'B3+D4+G4'), { chord: 'Em7' }], // 20
    ['E4:h.', lh('D2', 'F3+A3+D4'), { chord: 'Dm' }], // 21
    ['A4:q B4 C5', lh('A1', 'A3+C4+E4'), { dyn: 'p', chord: 'Am' }], // 22
    ['E5:q D5 B4', lh('D2', 'G3+B3+E4')], // 23
    ['D5:q C5 B4', lh('D2', 'D3+G3+B3+E4')], // 24
    ['D5:h.~', lh('D2', 'C3+E3+A3+D4')], // 25
    ['D5:h D5:q', lh('D2', 'C3+F#3+A3+D4'), { chord: 'D7' }], // 26
    ['E5:q F5 G5', lh('D2', 'A3+C4+F4'), { chord: 'Dm7' }], // 27
    ['A5:q C5 D5', lh('D2', 'A3+C4+E4')], // 28
    ['E5:q D5 B4', lh('D2', 'D3+G3+B3+E4')], // 29
    ['D5:h.~', lh('D2', 'C3+E3+A3+D4')], // 30
    ['D5:h D5:q', lh('D2', 'C3+F#3+A3+D4'), { chord: 'D7' }], // 31
    // first ending: up to D major
    ['G5:h.', lh('E2', 'B3+E4+G4'), { chord: 'Em' }], // 32
    ['F#5:h.', lh('F#2', 'A3+C#4+F#4'), { chord: 'F#m' }], // 33
    ['B4:q A4 B4', lh('B1', 'B3+D4+F#4'), { chord: 'Bm' }], // 34
    ['C#5:q D5 E5', lh('E2', 'C#4+E4+A4'), { chord: 'A' }], // 35
    ['C#5:q D5 E5', lh('E2', 'A3+C#4+F#4+A4'), { chord: 'F#m' }], // 36
    ['F#4:h. | r:q A3+D4 B3+D4+G4', 'E2:h. | r:q B2 E3'], // 37
    ['C4+E4+A4+C5:h.', 'A2+G3:h.', { chord: 'Am7' }], // 38
    ['D4+F#4+A4+D5:h.', 'D2+A2+D3:h.', { chord: 'D' }], // 39
    // second ending: the same climb, now down to D minor
    ['G5:h.', lh('E2', 'B3+E4+G4'), { chord: 'Em' }], // 40 (= 71)
    ['F5:h.', lh('E2', 'A3+D4+F4+A4')], // 41
    ['B4:q C5 F5', lh('E2', 'A3+C4+F4')], // 42
    ['E5:q D5 C5', lh('E2', 'C4+E4+A4')], // 43
    ['E5:q D5 C5', lh('E2', 'A3+C4+F4+A4')], // 44
    ['F4:h. | r:q A3+D4 B3+D4+G4', 'E2:h. | r:q B2 E3'], // 45
    ['C4+E4+A4+C5:h.', 'A2+G3:h.', { chord: 'Am7' }], // 46
    ['D4+F4+A4+D5:h.', 'D2+A2+D3:h.', { chord: 'Dm' }], // 47
  ];
  // played out: 1–39 (first ending), 1–31 again, the second ending
  const ORDER = [[1, 39], [1, 31], [40, 47]];
  const m = ORDER.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, k) => a + k))
    .map(n => ({ rh: B[n - 1][0], lh: B[n - 1][1], ...(B[n - 1][2] || {}) }));

  const sections = (start, again) => [
    { name: again ? 'Introduction again' : 'Introduction', from: start, to: start + 3, tip: 'Left hand alone: a low bass note on 1, then the soft chord on 2, held to the end of the bar. G and D take turns, every bar. Look at the next bass note while the chord sounds.' },
    { name: again ? 'First phrase again' : 'First phrase', from: start + 4, to: start + 11, tip: 'The melody starts on beat 2: F#–A, G–F#–C#, B–C#–D, then A and a long F# held for four bars. Count every beat of the long notes.' },
    { name: again ? 'Second phrase again' : 'Second phrase', from: start + 12, to: start + 20, tip: 'The same start, then it climbs to C# and F# over new basses (F#, B) and drops to a long E held for three bars over E minor.' },
    { name: again ? 'Middle part again' : 'Middle part', from: start + 21, to: start + 30, tip: 'C natural and F natural now: A–B–C, E–D–B, D–C–B, a long D. The bass stays on D; only the chords on beat 2 change.' },
  ];

  addSong({
    id: 'gymnopedie-1',
    title: 'Gymnopédie No. 1',
    from: 'Trois Gymnopédies',
    publicDomain: true, // shown without the secret (js/songs.js: songVisible)
    composer: 'Erik Satie',
    tempo: 66,
    time: [3, 4],
    key: 'D major',
    level: 'Beginner → intermediate',
    preview: 5,
    about: 'Satie marked it "Lent et douloureux": slow and sorrowful. The left hand rocks between two soft chords, ' +
      'G major 7 and D major 7, one bass note and one chord per bar, and over it the right hand floats a simple, ' +
      'slow melody. The whole tune is played twice: the first time it ends in D major, the second time in D minor. ' +
      'Few notes, but the slowness hides nothing: keep it soft and even, with the pedal changed on every bass note.',
    patterns: [
      'Left hand: bass note on 1, chord on 2 held through 3. The jump from the bass to the chord is about two octaves: find the chord by feel.',
      'Bars 1–16: G major 7 and D major 7 take turns every bar (G2 + B–D–F#, D2 + A–C#–F#).',
      'The melody mostly moves in quarter notes and then rests on a long note held for one to four bars: count it out.',
      'The middle part (bars 22–31) brings in C natural and F natural over a D bass, which gives the piece its old, modal colour.',
      'Both endings climb G, F#/F, then B; the first lands on D major, the second on D minor.',
    ],
    sections: [
      ...sections(1, false),
      { name: 'First ending', from: 32, to: 39, tip: 'Long G and F#, then B–A–B, C#–D–E twice, and the last bars land on D major. In bar 37 the right hand plays the small chords under its held F#.' },
      ...sections(40, true),
      { name: 'Second ending', from: 71, to: 78, tip: 'Like the first ending, now with F natural and C natural: it closes in D minor. Let the last chord ring with the pedal.' },
    ],
    measures: m,
  });
})();
