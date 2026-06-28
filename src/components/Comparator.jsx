import React, { useState } from 'react';
import { planetsData } from '../data/planets.js';
import './Comparator.css';

const STATS = [
  { key: 'distance',    label: 'Distance du Soleil', icon: '↔' },
  { key: 'diameter',    label: 'Diamètre',           icon: '⊙' },
  { key: 'moons',       label: 'Nombre de lunes',    icon: '◎' },
  { key: 'temperature', label: 'Température',         icon: '🌡' },
  { key: 'orbitDuration', label: 'Période orbitale', icon: '🔄', unit: 's (×6000)' },
];

// numeric value extractor for bar comparison
const numericVal = (planet, key) => {
  if (key === 'moons')         return planet.moons;
  if (key === 'orbitDuration') return planet.orbitDuration;
  if (key === 'distance')      return planet.orbitRadius;
  if (key === 'diameter')      return planet.size;
  if (key === 'temperature') {
    const v = parseFloat(planet.temperature.replace('°C','').replace('+',''));
    return isNaN(v) ? 0 : v + 300; // shift so all positive
  }
  return 0;
};

const PlanetSelect = ({ value, onChange, exclude }) => (
  <div className="planet-select-wrap">
    <div className="planet-select-grid">
      {planetsData.map(p => (
        <button
          key={p.id}
          className={`psel-btn ${value?.id === p.id ? 'psel-active' : ''} ${exclude?.id === p.id ? 'psel-disabled' : ''}`}
          onClick={() => exclude?.id !== p.id && onChange(p)}
          disabled={exclude?.id === p.id}
        >
          <div className="psel-sphere-wrap">
            <div
              className="psel-sphere"
              style={{
                background: `radial-gradient(circle at 32% 28%, ${p.gradient[p.gradient.length-1]} 0%, ${p.gradient[0]} 65%)`,
                boxShadow: `inset -4px -2px 8px rgba(0,0,0,0.7), 0 0 10px ${p.glowColor}44`,
              }}
            >
              <img src={`/planets/${p.id}.jpg`} alt={p.nameFr} className="psel-img" onError={e => e.target.style.display='none'} />
              <div className="psel-highlight" />
              <div className="psel-shadow"    />
            </div>
          </div>
          <span className="psel-name">{p.nameFr}</span>
        </button>
      ))}
    </div>
  </div>
);

const Comparator = () => {
  const [planetA, setPlanetA] = useState(planetsData[2]); // Earth
  const [planetB, setPlanetB] = useState(planetsData[4]); // Jupiter

  const maxVals = {};
  STATS.forEach(s => {
    maxVals[s.key] = Math.max(numericVal(planetA, s.key), numericVal(planetB, s.key)) || 1;
  });

  const displayVal = (planet, key) => {
    if (key === 'distance')       return planet.distance;
    if (key === 'diameter')       return planet.diameter;
    if (key === 'moons')          return planet.moons;
    if (key === 'temperature')    return planet.temperature;
    if (key === 'orbitDuration')  return `${planet.orbitDuration} unités`;
    return '—';
  };

  return (
    <div className="comparator-view">
      <div className="comp-header">
        <p className="comp-eyebrow">ANALYSE COMPARATIVE</p>
        <h2 className="comp-title">Comparer les Planètes</h2>
        <p className="comp-subtitle">Sélectionnez deux planètes pour comparer leurs caractéristiques</p>
      </div>

      {/* Planet selectors */}
      <div className="comp-selectors">
        <div className="comp-selector-col">
          <p className="selector-label" style={{ color: '#6c9eff' }}>Planète A</p>
          <PlanetSelect value={planetA} onChange={setPlanetA} exclude={planetB} />
        </div>
        <div className="comp-vs">VS</div>
        <div className="comp-selector-col">
          <p className="selector-label" style={{ color: '#ff6b9d' }}>Planète B</p>
          <PlanetSelect value={planetB} onChange={setPlanetB} exclude={planetA} />
        </div>
      </div>

      {/* Comparison result */}
      {planetA && planetB && (
        <div className="comp-result">

          {/* Planet heroes */}
          <div className="comp-heroes">
            <PlanetHero planet={planetA} color="#6c9eff" />
            <div className="comp-heroes-vs">
              <span>VS</span>
            </div>
            <PlanetHero planet={planetB} color="#ff6b9d" />
          </div>

          {/* Size comparison visual */}
          <div className="size-comparison">
            <p className="size-label">Taille relative</p>
            <div className="size-visual">
              <div className="size-planet-wrap">
                <div
                  className="size-sphere"
                  style={{
                    width:  `${Math.max(20, (planetA.size / Math.max(planetA.size, planetB.size)) * 120)}px`,
                    height: `${Math.max(20, (planetA.size / Math.max(planetA.size, planetB.size)) * 120)}px`,
                    background: `radial-gradient(circle at 35% 30%, ${planetA.gradient[planetA.gradient.length-1]} 0%, ${planetA.gradient[0]} 65%)`,
                    boxShadow: `inset -8px -4px 16px rgba(0,0,0,0.7), 0 0 20px ${planetA.glowColor}44`,
                  }}
                >
                  <img src={`/planets/${planetA.id}.jpg`} alt={planetA.nameFr} className="size-img" onError={e=>e.target.style.display='none'}/>
                  <div className="size-highlight"/><div className="size-shadow"/>
                </div>
                <span className="size-name" style={{ color:'#6c9eff' }}>{planetA.nameFr}</span>
              </div>
              <div className="size-planet-wrap">
                <div
                  className="size-sphere"
                  style={{
                    width:  `${Math.max(20, (planetB.size / Math.max(planetA.size, planetB.size)) * 120)}px`,
                    height: `${Math.max(20, (planetB.size / Math.max(planetA.size, planetB.size)) * 120)}px`,
                    background: `radial-gradient(circle at 35% 30%, ${planetB.gradient[planetB.gradient.length-1]} 0%, ${planetB.gradient[0]} 65%)`,
                    boxShadow: `inset -8px -4px 16px rgba(0,0,0,0.7), 0 0 20px ${planetB.glowColor}44`,
                  }}
                >
                  <img src={`/planets/${planetB.id}.jpg`} alt={planetB.nameFr} className="size-img" onError={e=>e.target.style.display='none'}/>
                  <div className="size-highlight"/><div className="size-shadow"/>
                </div>
                <span className="size-name" style={{ color:'#ff6b9d' }}>{planetB.nameFr}</span>
              </div>
            </div>
          </div>

          {/* Stats bars */}
          <div className="comp-stats">
            {STATS.map(stat => {
              const vA = numericVal(planetA, stat.key);
              const vB = numericVal(planetB, stat.key);
              const mx = Math.max(vA, vB) || 1;
              return (
                <div key={stat.key} className="comp-stat-row">
                  <div className="csr-label">
                    <span className="csr-icon">{stat.icon}</span>
                    <span>{stat.label}</span>
                  </div>
                  <div className="csr-bars">
                    {/* Planet A bar */}
                    <div className="csr-side">
                      <span className="csr-val" style={{ color:'#6c9eff' }}>{displayVal(planetA, stat.key)}</span>
                      <div className="csr-bar-bg">
                        <div className="csr-bar csr-bar-a" style={{ width: `${(vA/mx)*100}%` }} />
                      </div>
                    </div>
                    {/* Planet B bar */}
                    <div className="csr-side csr-side-b">
                      <div className="csr-bar-bg">
                        <div className="csr-bar csr-bar-b" style={{ width: `${(vB/mx)*100}%` }} />
                      </div>
                      <span className="csr-val" style={{ color:'#ff6b9d' }}>{displayVal(planetB, stat.key)}</span>
                    </div>
                  </div>
                  {/* Winner badge */}
                  <div className="csr-winner">
                    {vA > vB
                      ? <span className="winner-dot" style={{ background:'#6c9eff' }}>{planetA.nameFr[0]}</span>
                      : vB > vA
                        ? <span className="winner-dot" style={{ background:'#ff6b9d' }}>{planetB.nameFr[0]}</span>
                        : <span className="winner-dot equal">=</span>
                    }
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fun facts */}
          <div className="comp-funfacts">
            <div className="funfact-card" style={{ '--c': '#6c9eff' }}>
              <p className="ff-planet">{planetA.nameFr}</p>
              <p className="ff-desc">{planetA.description}</p>
            </div>
            <div className="funfact-card" style={{ '--c': '#ff6b9d' }}>
              <p className="ff-planet">{planetB.nameFr}</p>
              <p className="ff-desc">{planetB.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const PlanetHero = ({ planet, color }) => (
  <div className="planet-hero">
    <div className="ph-sphere-wrap">
      <div
        className="ph-sphere"
        style={{
          background: `radial-gradient(circle at 35% 30%, ${planet.gradient[planet.gradient.length-1]} 0%, ${planet.gradient[0]} 65%)`,
          boxShadow: `inset -12px -6px 24px rgba(0,0,0,0.75), 0 0 30px ${planet.glowColor}55`,
        }}
      >
        <img src={`/planets/${planet.id}.jpg`} alt={planet.nameFr} className="ph-img" onError={e=>e.target.style.display='none'}/>
        <div className="ph-highlight"/><div className="ph-shadow"/>
      </div>
    </div>
    <p className="ph-name" style={{ color }}>{planet.nameFr}</p>
    <p className="ph-order">N° {planet.order}</p>
  </div>
);

export default Comparator;
