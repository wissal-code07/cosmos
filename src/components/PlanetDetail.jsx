import React, { useEffect, useState } from 'react';
import './PlanetDetail.css';

const PlanetDetail = ({ planet, onClose }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const stats = [
    { label: 'Distance du Soleil', value: planet.distance,    icon: '↔' },
    { label: 'Diamètre',           value: planet.diameter,    icon: '⊙' },
    { label: 'Lunes',              value: planet.moons,       icon: '◎' },
    { label: 'Température',        value: planet.temperature, icon: '🌡' },
  ];

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div
        className="detail-card"
        onClick={e => e.stopPropagation()}
        style={{ '--accent': planet.glowColor, '--planet-color': planet.color }}
      >
        <button className="detail-close" onClick={onClose} aria-label="Fermer">✕</button>

        {/* Header */}
        <div className="detail-header">
          <div className="detail-planet-visual">

            {/* Sphere with real image */}
            <div
              className="detail-sphere"
              style={{
                boxShadow: `
                  inset -28px -10px 45px rgba(0,0,0,0.85),
                  inset 8px 8px 20px rgba(255,255,255,0.10),
                  0 0 60px ${planet.glowColor}55,
                  0 0 120px ${planet.glowColor}22
                `,
              }}
            >
              {!imgError ? (
                <img
                  src={`/planets/${planet.id}.jpg`}
                  alt={planet.nameFr}
                  className="detail-planet-img"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="detail-planet-fallback" style={{
                  background: `radial-gradient(circle at 35% 30%, ${planet.gradient[planet.gradient.length-1]} 0%, ${planet.gradient[0]} 60%)`,
                }} />
              )}
              <div className="detail-highlight" />
              <div className="detail-shadow-overlay" />
            </div>

            {/* Saturn rings */}
            {planet.id === 'saturn' && (
              <div className="detail-saturn-rings">
                <div className="detail-ring r1" style={{ borderColor: `${planet.color}99` }} />
                <div className="detail-ring r2" style={{ borderColor: `${planet.color}66` }} />
                <div className="detail-ring r3" style={{ borderColor: `${planet.color}44` }} />
              </div>
            )}

            {/* Uranus rings */}
            {planet.id === 'uranus' && (
              <div className="detail-uranus-rings">
                <div className="detail-ring r1" style={{ borderColor: `${planet.color}77` }} />
                <div className="detail-ring r2" style={{ borderColor: `${planet.color}44` }} />
              </div>
            )}
          </div>

          <div className="detail-title-block">
            <p className="detail-order">PLANÈTE N°{planet.order}</p>
            <h2 className="detail-name">{planet.nameFr.toUpperCase()}</h2>
            <p className="detail-name-en">{planet.name}</p>
            <div className="detail-accent-line" />
          </div>
        </div>

        {/* Description */}
        <p className="detail-description">{planet.description}</p>

        {/* Stats */}
        <div className="detail-stats">
          {stats.map(stat => (
            <div className="stat-cell" key={stat.label}>
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* System strip */}
        <div className="detail-system-strip">
          {[1,2,3,4,5,6,7,8].map(n => (
            <div key={n} className={`strip-dot ${n === planet.order ? 'strip-dot-active' : ''}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlanetDetail;
