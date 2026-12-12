let ctx: AudioContext | null = null;

function context(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

export function unlockAudio() {
  const audio = context();
  if (audio && audio.state === "suspended") void audio.resume();
}

export function fanfare() {
  const audio = context();
  if (!audio) return;
  [523, 659, 784, 1046].forEach((freq, i) => {
    const osc = audio.createOscillator();
    const amp = audio.createGain();
    osc.type = i === 3 ? "triangle" : "sine";
    osc.frequency.value = freq;
    osc.connect(amp);
    amp.connect(audio.destination);
    const start = audio.currentTime + i * 0.11;
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(0.06, start + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
    osc.start(start);
    osc.stop(start + 0.24);
  });
}

export function tone(freq: number, ms = 90, gain = 0.04) {
  const audio = context();
  if (!audio) return;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  amp.gain.value = gain;
  osc.connect(amp);
  amp.connect(audio.destination);
  const now = audio.currentTime;
  amp.gain.setValueAtTime(gain, now);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + ms / 1000);
  osc.start(now);
  osc.stop(now + ms / 1000);
}
