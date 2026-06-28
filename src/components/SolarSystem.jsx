import React, { useState, useRef, useEffect } from 'react';
import { planetsData } from '../data/planets.js';
import Planet from './Planet.jsx';
import Sun from './Sun.jsx';
import './SolarSystem.css';

const SolarSystem = ({ onPlanetClick, selectedPlanet, speed, setSpeed }) => {
  const containerRef = useRef(null);
  const [containerSize, setContainerSize] = useState({ w: 1200, h: 700 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerSize({ w: rect.width, h: rect.height });
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const cx = containerSize.w * 0.42;
  const cy = containerSize.h * 0.52;
  const scaleFactor = Math.min(containerSize.w / 1400, containerSize.h / 800, 1);

  const speedPresets = [
    { label: 'Réel',  value: 0.1 },
    { label: '×1',    value: 1   },
    { label: '×5',    value: 5   },
    { label: '×20',   value: 20  },
  ];

  return (
    <div className="solar-system" ref={containerRef}>

      {/* ── Controls panel ── */}
      <div className="controls-panel">
        {/* Pause */}
        <button
          className="ctrl-btn pause-btn"
          onClick={() => setPaused(p => !p)}
          title={paused ? 'Reprendre' : 'Pause'}
        >
          {paused
            ? <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            : <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          }
        </button>

        {/* Speed section */}
        <div className="speed-section">
          <span className="speed-label">Vitesse</span>

          {/* Presets */}
          <div className="speed-presets">
            {speedPresets.map(p => (
              <button
                key={p.label}
                className={`preset-btn ${speed === p.value ? 'active' : ''}`}
                onClick={() => setSpeed(p.value)}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Slider */}
          <div className="speed-slider-wrap">
            <span className="speed-min">×0.1</span>
            <input
              type="range"
              className="speed-slider"
              min="0.1"
              max="50"
              step="0.1"
              value={speed}
              onChange={e => setSpeed(parseFloat(e.target.value))}
            />
            <span className="speed-cur">×{speed % 1 === 0 ? speed : speed.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Hint */}
      <p className="solar-hint">Cliquez sur une planète pour en savoir plus</p>

      {/* SVG orbits */}
      <svg className="orbits-svg" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }}>
        {planetsData.map((planet, i) => {
          const r = planet.orbitRadius * scaleFactor;
          return (
            <ellipse
              key={planet.id}
              cx={cx} cy={cy}
              rx={r}  ry={r * 0.28}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
              strokeDasharray={i % 2 === 0 ? 'none' : '4 8'}
            />
          );
        })}
      </svg>

      {/* Sun */}
      <div style={{ position:'absolute', left:cx, top:cy, transform:'translate(-50%,-50%)', zIndex:20 }}>
        <Sun scale={scaleFactor} />
      </div>

      {/* Planets */}
      {planetsData.map((planet, i) => (
        <Planet
          key={planet.id}
          planet={planet}
          cx={cx} cy={cy}
          scaleFactor={scaleFactor}
          paused={paused}
          speed={speed}
          isSelected={selectedPlanet?.id === planet.id}
          onClick={() => onPlanetClick(planet)}
          zIndex={10 + i}
        />
      ))}

      {/* Distance ruler */}
      <div className="distance-ruler">
        {planetsData.map(p => (
          <div key={p.id} className="ruler-item">
            <div className="ruler-dot" style={{ background: p.color }} />
            <span className="ruler-name">{p.nameFr}</span>
            <span className="ruler-dist">{p.distance}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SolarSystem;
