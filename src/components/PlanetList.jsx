import React, { useState } from 'react';
import { planetsData } from '../data/planets.js';
import PlanetDetail from './PlanetDetail.jsx';
import './PlanetList.css';

const PlanetList = ({ onPlanetClick }) => {
  const [selected, setSelected] = useState(null);

  const handleClick = (planet) => {
    setSelected(planet);
  };

  return (
    <div className="planet-list-view">
      <div className="list-header">
        <p className="list-eyebrow">NOTRE VOISINAGE COSMIQUE</p>
        <h2 className="list-title">Les 8 Planètes</h2>
        <p className="list-subtitle">Cliquez sur une planète pour découvrir ses caractéristiques</p>
      </div>

      <div className="planets-grid">
        {planetsData.map((planet, i) => (
          <PlanetCard
            key={planet.id}
            planet={planet}
            index={i}
            onClick={() => handleClick(planet)}
          />
        ))}
      </div>

      {selected && (
        <PlanetDetail planet={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
};

const PlanetCard = ({ planet, index, onClick }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="planet-card"
      onClick={onClick}
      style={{
        '--planet-color': planet.color,
        '--planet-glow': planet.glowColor,
        animationDelay: `${index * 0.08}s`
      }}
    >
      <div className="card-number">0{planet.order}</div>

      <div className="card-sphere-wrap">
        <div className="card-sphere" style={{
          boxShadow: `inset -10px -5px 22px rgba(0,0,0,0.8), inset 3px 3px 10px rgba(255,255,255,0.12), 0 0 28px ${planet.glowColor}44`,
        }}>
          {!imgError ? (
            <img
              src={`/planets/${planet.id}.jpg`}
              alt={planet.nameFr}
              className="card-planet-img"
              onError={() => setImgError(true)}
            />
          ) : (
            <div style={{
              position:'absolute', inset:0,
              background: `radial-gradient(circle at 35% 30%, ${planet.gradient[planet.gradient.length-1]} 0%, ${planet.gradient[0]} 60%)`,
            }} />
          )}
          <div className="card-planet-highlight" />
          <div className="card-planet-shadow" />
        </div>

        {planet.id === 'saturn' && (
          <div className="card-saturn-rings">
            <div className="cring r1" style={{ borderColor: `${planet.color}77` }} />
            <div className="cring r2" style={{ borderColor: `${planet.color}44` }} />
          </div>
        )}
        {planet.id === 'uranus' && (
          <div className="card-uranus-rings">
            <div className="cring r1" style={{ borderColor: `${planet.color}66` }} />
          </div>
        )}
      </div>

      <div className="card-info">
        <h3 className="card-name">{planet.nameFr}</h3>
        <p className="card-dist">{planet.distance}</p>
        <div className="card-tags">
          <span className="card-tag">{planet.moons} lune{planet.moons !== 1 ? 's' : ''}</span>
          <span className="card-tag">{planet.temperature}</span>
        </div>
      </div>

      <div className="card-arrow">→</div>
    </div>
  );
};





export default PlanetList;
