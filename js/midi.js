'use strict';
// ---------- Web MIDI initialization ----------
// No MIDI (none connected, no permission, or unsupported): offer the microphone via a double tap on the
// display box (see tabs.js). Nothing starts on its own; the offer disappears once the mic or MIDI is in use.
let micOffer = false;
function micOfferPending() { return micOffer && mode !== 'ear' && !micActive && !$('mic-toggle').checked; }
function updateMicOfferHint() { $('mic-offer-hint').hidden = !micOfferPending(); }
function autoMicFallback() { micOffer = true; updateMicOfferHint(); }

function initializeMidi() {
  if (midiStarted) return;
  midiStarted = true;
  if (navigator.requestMIDIAccess) {
    navigator.requestMIDIAccess().then(midiAccess => {
      updateMidiState(midiAccess);
      midiAccess.onstatechange = () => updateMidiState(midiAccess);
    }, () => {
      $('midi-text').textContent = 'MIDI unavailable';
      autoMicFallback();
    });
  } else {
    $('midi-text').textContent = 'MIDI unsupported';
    autoMicFallback();
  }
}

function updateMidiState(midiAccess) {
  let inputs = Array.from(midiAccess.inputs.values());
  const status = $('midi-status');
  const text = $('midi-text');
  const btn = $('connect');

  if (inputs.length > 0) {
    status.classList.add('on');
    text.textContent = `${inputs.length} MIDI device(s) connected`;
    btn.hidden = true;
    micOffer = false; updateMicOfferHint();
    inputs.forEach(input => {
      input.onmidimessage = handleMidiMessage;
    });
  } else {
    status.classList.remove('on');
    text.textContent = 'No MIDI device found';
    autoMicFallback();
    btn.hidden = false;
    btn.onclick = () => {
      navigator.requestMIDIAccess({ sysex: true }).then(access => updateMidiState(access));
    };
  }
}

// ---------- MIDI buttons (Settings → MIDI controls, used in the Songs practice view): a key or controller button ----------
// Set: the next key / button pressed becomes it. In the Songs practice view it is not played as a note: it calls its
// action (js/songs.js). Saved as { type: 'note' | 'cc', num } under `store`:
//   start / restart  `song-midi-button`     songApp.startRestart()
//   bar back         `song-midi-bar-back`   songApp.seekBar(-1)
//   bar forward      `song-midi-bar-fwd`    songApp.seekBar(1)
// Only one control learns at a time: pressing Set cancels the others.
const midiLearnCancels = [];
function cancelMidiLearns(except) { midiLearnCancels.forEach(f => { if (f !== except) f(); }); }
function midiButtonName(r) {
  if (!r) return 'None';
  return r.type === 'cc' ? `Controller ${r.num}` : `Key ${NAMES[r.num % 12]}${Math.floor(r.num / 12) - 1}`;
}
function makeMidiButton(id, store, action) {
  let btn = null, learn = false;
  try { btn = JSON.parse(localStorage.getItem(store)); } catch { /* ignore */ }
  const ui = () => {
    $(id + '-name').textContent = learn ? 'Press a key or button…' : midiButtonName(btn);
    $(id + '-learn').textContent = learn ? 'Cancel' : 'Set';
    $(id + '-learn').setAttribute('aria-pressed', String(learn));
    $(id + '-clear').disabled = !btn || learn;
  };
  const save = r => {
    btn = r; learn = false;
    try { localStorage.setItem(store, JSON.stringify(r)); } catch { /* ignore */ }
    ui();
  };
  const cancel = () => { if (learn) { learn = false; ui(); } };
  midiLearnCancels.push(cancel);
  $(id + '-learn').addEventListener('click', () => { learn = !learn; if (learn) cancelMidiLearns(cancel); ui(); });
  $(id + '-clear').addEventListener('click', () => save(null));
  ui();
  // true when the message was this button (or set it), and is not played
  return function message(command, num, value) {
    const press = (command === 9 && value > 0) || (command === 11 && num !== 64 && value > 0);
    if (learn) {
      if (press) save({ type: command === 9 ? 'note' : 'cc', num });
      return press;
    }
    if (!btn || mode !== 'songs') return false;
    const cmd = btn.type === 'cc' ? 11 : 9;
    if (command !== cmd || num !== btn.num) return false;
    if (value === 0) return cmd === 11; // a controller button let go: nothing (a key let go goes on to noteOff)
    return action();
  };
}
const midiButtonMessages = [
  makeMidiButton('song-midi-btn', 'song-midi-button', () => songApp.startRestart()),
  makeMidiButton('song-midi-back', 'song-midi-bar-back', () => songApp.seekBar(-1)),
  makeMidiButton('song-midi-fwd', 'song-midi-bar-fwd', () => songApp.seekBar(1)),
];

// ---------- knobs (Settings → MIDI controls): a slider / knob, learnt as a controller number ----------
// Set: the next controller moved becomes it. Saved as { num } under `store`:
//   volume  `midi-volume-knob`  its 0..127 spans the Volume slider's range (js/audio.js), in every tab
//   scroll  `midi-scroll-knob`  its 0..127 spans the song, bar by bar (songApp.seekFraction, Songs practice view)
function makeMidiKnob(id, store, action) {
  let knob = null, learn = false;
  try { knob = JSON.parse(localStorage.getItem(store)); } catch { /* ignore */ }
  const ui = () => {
    $(id + '-name').textContent = learn ? 'Move a slider or knob…' : knob ? `Controller ${knob.num}` : 'None';
    $(id + '-learn').textContent = learn ? 'Cancel' : 'Set';
    $(id + '-learn').setAttribute('aria-pressed', String(learn));
    $(id + '-clear').disabled = !knob || learn;
  };
  const save = r => {
    knob = r; learn = false;
    try { localStorage.setItem(store, JSON.stringify(r)); } catch { /* ignore */ }
    ui();
  };
  const cancel = () => { if (learn) { learn = false; ui(); } };
  midiLearnCancels.push(cancel);
  $(id + '-learn').addEventListener('click', () => { learn = !learn; if (learn) cancelMidiLearns(cancel); ui(); });
  $(id + '-clear').addEventListener('click', () => save(null));
  ui();
  // true when the message was this knob (or set it)
  return function message(command, num, value) {
    if (command !== 11 || num === 64) return false; // controllers only, not the sustain pedal
    if (learn) { save({ num }); return true; }
    if (!knob || num !== knob.num) return false;
    action(value / 127);
    return true;
  };
}
const midiKnobMessages = [
  makeMidiKnob('midi-volume', 'midi-volume-knob', f => {
    const slider = $('volume');
    if (!slider) return;
    slider.value = +slider.min + (+slider.max - +slider.min) * f;
    slider.dispatchEvent(new Event('input')); // saves it and sets the gain
  }),
  makeMidiKnob('midi-scroll', 'midi-scroll-knob', f => { if (mode === 'songs') songApp.seekFraction(f); }),
];

function handleMidiMessage(event) {
  const [status, note, velocity] = event.data;
  const command = status >> 4;
  const channel = status & 0xf;
  if (midiKnobMessages.some(m => m(command, note, velocity))) return;
  if (midiButtonMessages.some(m => m(command, note, velocity))) return;

  if (command === 9 && velocity > 0) {
    setInputDevice('midi'); noteOn(note, true, velocity / 127);
  } else if (command === 8 || (command === 9 && velocity === 0)) {
    noteOff(note);
  } else if (command === 11 && note === 64) { // control change 64: sustain pedal (value ≥ 64 = down)
    setSustain(velocity >= 64);
  }
}

