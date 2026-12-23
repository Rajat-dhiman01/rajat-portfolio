import { useEffect, useRef, useState } from "react";
import "./Oscilloscope.css";

const defaults = { frequency: 100, amplitude: 2, time: 2, volts: 1, noise: 0.35, cutoff: 300 };

function Control({ name, label, value, min, max, step, unit, onChange }) {
  const drag = useRef(null);
  const input = useRef(null);
  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    input.current.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, y: event.clientY, value };
  }
  function moveDrag(event) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    const distance = start.y - event.clientY;
    const steps = Math.round((start.value - min + distance * (max - min) / 160) / step);
    const next = Math.min(max, Math.max(min, Number((min + steps * step).toFixed(4))));
    if (next !== value) onChange(name, next);
  }
  const angle = -135 + 270 * (value - min) / (max - min);
  return <label className="scope-control">
    <span>{label}</span>
    <span className="scope-knob" aria-hidden="true" style={{ transform: `rotate(${angle}deg)` }}
      onPointerDown={startDrag} onPointerMove={moveDrag}
      onLostPointerCapture={() => { drag.current = null; }} />
    <input ref={input} type="range" aria-label={label} aria-valuetext={`${value} ${unit}`} name={name} min={min} max={max} step={step} value={value}
      onChange={event => onChange(name, Number(event.target.value))} />
    <output>{value} {unit}</output>
  </label>;
}

export default function Oscilloscope({ embedded = false }) {
  const Container = embedded ? "div" : "main";
  const Heading = embedded ? "h2" : "h1";
  const canvasRef = useRef(null);
  const [settings, setSettings] = useState(defaults);
  const [wave, setWave] = useState("sine");
  const [filter, setFilter] = useState(true);
  const [running, setRunning] = useState(true);
  const [trigger, setTrigger] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    let timer;
    let visible = false;
    let frame = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    function draw() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const scale = Math.min(devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
      }
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, width, height);
      context.strokeStyle = "#20362f";
      context.lineWidth = 1;
      for (let column = 0; column <= 10; column++) {
        context.beginPath();
        context.moveTo(column * width / 10, 0);
        context.lineTo(column * width / 10, height);
        context.stroke();
      }
      for (let row = 0; row <= 8; row++) {
        context.beginPath();
        context.moveTo(0, row * height / 8);
        context.lineTo(width, row * height / 8);
        context.stroke();
      }
      const count = 4096;
      const duration = settings.time * 10 / 1000;
      const dt = duration / count;
      const coefficient = 1 - Math.exp(-2 * Math.PI * settings.cutoff * dt);
      const input = [];
      const output = [];
      let previous = 0;
      let random = 321 + frame;
      // Warm up the filter for ten time constants before drawing the window.
      const warmup = Math.ceil(10 / (2 * Math.PI * settings.cutoff * dt));
      for (let sample = -warmup; sample <= count; sample++) {
        const phase = (sample * dt + (trigger ? 0 : frame * 0.0002)) * settings.frequency;
        const sine = Math.sin(2 * Math.PI * phase);
        const clean = settings.amplitude * (wave === "sine" ? sine : wave === "square" ? (sine >= 0 ? 1 : -1) : 2 / Math.PI * Math.asin(sine));
        random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
        const signal = clean + settings.noise * (2 * random / 4294967296 - 1);
        previous += coefficient * (signal - previous);
        if (sample >= 0) {
          input.push(signal);
          output.push(previous);
        }
      }
      function trace(values, color) {
        context.strokeStyle = color;
        context.lineWidth = 1.5;
        context.beginPath();
        values.forEach((value, index) => {
          const x = index / count * width;
          const y = height / 2 - value / settings.volts * height / 8;
          if (index === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        });
        context.stroke();
      }
      trace(input, filter ? "#ccaa6a" : "#78e9b1");
      if (filter) trace(output, "#78e9b1");
    }

    function playback() {
      clearInterval(timer);
      draw();
      if (visible && running && !document.hidden && !reduced.matches) {
        timer = setInterval(() => { frame++; draw(); }, 80);
      }
    }
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      playback();
    });
    const resize = new ResizeObserver(draw);
    observer.observe(canvas);
    resize.observe(canvas);
    document.addEventListener("visibilitychange", playback);
    reduced.addEventListener("change", playback);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", playback);
      reduced.removeEventListener("change", playback);
    };
  }, [settings, wave, filter, running, trigger]);

  function change(name, value) {
    setSettings(previous => ({ ...previous, [name]: value }));
  }

  return <Container className="scope-page">
    {!embedded && <a className="scope-back" href="/#oscilloscope">← Back to the portfolio</a>}
    <p className="scope-eyebrow">Electronics / interactive study</p>
    <Heading className="scope-heading">A signal on the bench.</Heading>
    <p className="scope-intro">Add some noise. Lower the filter cutoff. Watch what happens to the signal you wanted to keep.</p>
    <section className="scope-instrument" aria-label="Simulated oscilloscope">
      <header className="scope-top"><span>Signal study <small>01</small></span><span className="scope-status">{running ? "RUN" : "HOLD"}</span></header>
      <div className="scope-layout">
        <div className="scope-display">
          <div className="scope-readout"><span>{settings.time} ms/div</span><span>{settings.volts} V/div</span><span>{settings.frequency} Hz</span></div>
          <canvas ref={canvasRef} role="img" aria-label={`${wave} waveform at ${settings.frequency} hertz and ${settings.amplitude} volts peak, with ${settings.noise} volts peak noise. ${filter ? "Input and low-pass output shown." : "Input shown."}`} />
          <div className="scope-legend"><span className={filter ? "scope-input" : ""}>● Input</span>{filter && <span>● Low-pass output</span>}</div>
          <p className="scope-scale">10 horizontal divisions · 8 vertical divisions</p>
        </div>
        <div className="scope-panel">
          <label className="scope-wave">Waveform<select value={wave} onChange={event => setWave(event.target.value)}><option value="sine">Sine</option><option value="square">Square</option><option value="triangle">Triangle</option></select></label>
          <p className="scope-hint">Drag a knob up or down to adjust it.</p>
          <div className="scope-controls">
            <Control label="Frequency" name="frequency" value={settings.frequency} min={10} max={500} step={10} unit="Hz" onChange={change} />
            <Control label="Amplitude" name="amplitude" value={settings.amplitude} min={0.2} max={4} step={0.1} unit="V peak" onChange={change} />
            <Control label="Timebase" name="time" value={settings.time} min={0.2} max={5} step={0.2} unit="ms/div" onChange={change} />
            <Control label="Vertical" name="volts" value={settings.volts} min={0.5} max={2} step={0.5} unit="V/div" onChange={change} />
            <Control label="Noise" name="noise" value={settings.noise} min={0} max={1.5} step={0.05} unit="V peak" onChange={change} />
            <Control label="Filter cutoff" name="cutoff" value={settings.cutoff} min={10} max={1000} step={10} unit="Hz" onChange={change} />
          </div>
          <div className="scope-buttons">
            <button aria-pressed={filter} onClick={() => setFilter(!filter)}>Low-pass</button>
            <button aria-pressed={trigger} onClick={() => setTrigger(!trigger)}>Phase lock</button>
            <button onClick={() => setRunning(!running)}>{running ? "Hold" : "Run"}</button>
            <button onClick={() => { setSettings(defaults); setWave("sine"); setFilter(true); setTrigger(true); setRunning(true); }}>Reset</button>
          </div>
        </div>
      </div>
      <footer>Simulated signals · First-order low-pass filter · Amplitude is peak voltage</footer>
    </section>
    <p className="scope-note">Try a square wave with no noise, then lower the cutoff to 100 Hz. The corners round off because the filter attenuates the higher harmonics that give a square wave its shape.</p>
    <p className="scope-note">Phase lock aligns the generated signal to the display. Noise is sampled uniformly on each acquisition. Hold freezes acquisition until you change a control.</p>
  </Container>;
}
