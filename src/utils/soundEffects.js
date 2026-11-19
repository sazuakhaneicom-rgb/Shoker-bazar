/**
 * Subtle and high-end celebration audio chime synthesized via Web Audio API.
 * Requires zero external audio files and fails silently if autoplay is blocked.
 */
export function playOrderSuccessSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    // High-end pleasant arpeggio chime: C5 -> E5 -> G5 -> C6
    const chord = [
      { freq: 523.25, time: 0.0, dur: 0.2 },
      { freq: 659.25, time: 0.1, dur: 0.22 },
      { freq: 783.99, time: 0.2, dur: 0.28 },
      { freq: 1046.5, time: 0.32, dur: 0.5 },
    ];

    chord.forEach(({ freq, time, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + time);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime + time);
      gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + time + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + time);
      osc.stop(ctx.currentTime + time + dur + 0.05);
    });

    setTimeout(() => {
      try {
        ctx.close();
      } catch {}
    }, 1200);
  } catch {
    // Fail silently
  }
}

