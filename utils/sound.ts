// Short mechanical keyboard click sound (Base64 encoded to avoid external dependency)
// This is a short, crisp "click" sound.
export const KEYPRESS_SOUND_URL = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";

// 这是一个更真实的机械键盘音效 (Blue Switch style)
// 由于 Base64 较长，为了代码整洁，我们使用 Web Audio API 实时合成一个类似的“咔哒”声，
// 这样既不需要下载文件，也不占用大量代码行数，且响应速度最快。

export const playKeystrokeSound = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const t = ctx.currentTime;
    
    // Oscillator for the "tone" part
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.05);
    
    // Noise buffer for the "click" part
    const bufferSize = ctx.sampleRate * 0.05; // 50ms
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    
    // Gain (Volume) envelope
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.1, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.05);
    
    // Filter to make it sound more like a plastic key
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1000;

    // Connect graph
    // Noise -> Filter -> Gain -> Dest
    noise.connect(filter);
    filter.connect(gain);
    
    // Osc -> Gain -> Dest (Subtle body sound)
    osc.connect(gain);
    
    gain.connect(ctx.destination);
    
    osc.start(t);
    osc.stop(t + 0.05);
    noise.start(t);
    noise.stop(t + 0.05);

  } catch (e) {
    // Ignore audio errors (e.g. user hasn't interacted with page yet)
    console.error(e);
  }
};
