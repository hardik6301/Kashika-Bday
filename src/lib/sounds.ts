let ctx: AudioContext | null = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(
  freq: number,
  duration = 0.12,
  type: OscillatorType = "sine",
  gain = 0.05,
  delay = 0
) {
  const audio = getCtx();
  if (!audio) return;
  const osc = audio.createOscillator();
  const g = audio.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.value = gain;
  osc.connect(g);
  g.connect(audio.destination);
  const t = audio.currentTime + delay;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + duration);
  osc.start(t);
  osc.stop(t + duration + 0.02);
}

export const sounds = {
  click: () => tone(520, 0.06, "triangle", 0.04),
  unlock: () => {
    tone(523, 0.1, "sine", 0.05, 0);
    tone(659, 0.12, "sine", 0.05, 0.08);
    tone(784, 0.18, "sine", 0.06, 0.16);
  },
  success: () => {
    tone(660, 0.1, "sine", 0.05);
    tone(880, 0.16, "sine", 0.05, 0.1);
  },
  stamp: () => tone(180, 0.08, "square", 0.03),
  envelope: () => {
    tone(300, 0.15, "sine", 0.04);
    tone(420, 0.2, "sine", 0.035, 0.1);
  },
  confetti: () => {
    for (let i = 0; i < 6; i++) {
      tone(400 + i * 80, 0.08, "triangle", 0.025, i * 0.04);
    }
  },
  whoosh: () => tone(220, 0.2, "sawtooth", 0.02),
};
