/** The sound of paper, made from filtered noise so there is no file to load. */
let audio, noise;
export function rustle(strength = 1) {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    if (!noise) { noise = audio.createBuffer(1, audio.sampleRate * 0.6, audio.sampleRate); const d = noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = b * 0.6 + (Math.random() * 2 - 1) * 0.4; d[i] = b * (Math.random() < 0.02 ? 1.8 : 1); } }
    const t = audio.currentTime, long = 0.42, src = audio.createBufferSource(), band = audio.createBiquadFilter(), gain = audio.createGain();
    src.buffer = noise; src.playbackRate.value = 0.85 + Math.random() * 0.3; band.type = 'bandpass'; band.Q.value = 0.7;
    band.frequency.setValueAtTime(1100, t); band.frequency.exponentialRampToValueAtTime(4200, t + long * 0.55); band.frequency.exponentialRampToValueAtTime(1500, t + long);
    gain.gain.setValueAtTime(0.0001, t); gain.gain.exponentialRampToValueAtTime(0.17 * strength, t + long * 0.4); gain.gain.exponentialRampToValueAtTime(0.05 * strength, t + long * 0.7); gain.gain.exponentialRampToValueAtTime(0.0001, t + long);
    src.connect(band).connect(gain).connect(audio.destination); src.start(t, Math.random() * 0.1, long + 0.02);
  } catch { /* a silent page still turns */ }
}
