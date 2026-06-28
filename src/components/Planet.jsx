import React, { useEffect, useState } from 'react';
import './Planet.css';

const Planet = ({ planet, cx, cy, scaleFactor, paused, speed = 1, isSelected, onClick, zIndex }) => {
  const [angle, setAngle]     = useState(planet.order * 40);
  const [imgError, setImgError] = useState(false);

  const orbitR  = planet.orbitRadius * scaleFactor;
  const orbitRY = orbitR * 0.28;
  const size    = planet.size * Math.max(scaleFactor, 0.6);

  useEffect(() => {
    if (paused) return;
    let frameId;
    let lastTime = null;
    const baseSpeed = 360 / (planet.orbitDuration * 6000);
    const animate = (time) => {
      if (lastTime !== null)
        setAngle(a => a + baseSpeed * speed * (time - lastTime));
      lastTime = time;
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [paused, speed, planet.orbitDuration]);

  const rad       = (angle * Math.PI) / 180;
  const x         = cx + orbitR  * Math.cos(rad);
  const y         = cy + orbitRY * Math.sin(rad);
  const isInFront = Math.sin(rad) > 0;

  const shadowInset = `inset -${size*0.28}px -${size*0.1}px ${size*0.35}px rgba(0,0,0,0.85)`;
  const glowOuter   = `0 0 ${size*0.5}px ${planet.glowColor}55`;

  return (
    <div
      className={`planet-wrapper ${isSelected ? 'planet-selected' : ''}`}
      style={{
        position: 'absolute',
        left: x, top: y,
        transform: 'translate(-50%, -50%)',
        zIndex: isInFront ? zIndex + 5 : zIndex,
        cursor: 'pointer',
      }}
      onClick={onClick}
    >
      {/* Atmospheric glow */}
      <div className="planet-glow" style={{
        width: size*2.2, height: size*2.2,
        background: `radial-gradient(circle, ${planet.glowColor}28 0%, transparent 65%)`,
      }} />

      {/* ── Saturn rings (realistic image) ── */}
      {planet.id === 'saturn' && (
        <div
          className="saturn-rings-img-wrap"
          style={{ width: size * 3.2, height: size * 3.2 }}
        >
          <img
            src="/planets/saturn_rings.jpg"
            alt="anneaux de Saturne"
            className="saturn-rings-img"
          />
        </div>
      )}

      {/* ── Uranus rings (CSS) ── */}
      {planet.id === 'uranus' && (
        <div className="uranus-rings uranus-rings-back" style={{
          width: size*2.2, height: size*0.3,
          left: -size*0.6, top: size*0.35,
        }}>
          <div className="ring ring-1" style={{ borderColor: `${planet.color}66` }} />
          <div className="ring ring-2" style={{ borderColor: `${planet.color}44` }} />
        </div>
      )}

      {/* Planet sphere */}
      <div className="planet-sphere" style={{ width: size, height: size, boxShadow: `${shadowInset}, ${glowOuter}` }}>
        {!imgError ? (
          <img
            src={`/planets/${planet.id}.jpg`}
            alt={planet.nameFr}
            className="planet-img"
            style={{ animationDuration: `${planet.rotationDuration * 4}s` }}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="planet-img-fallback" style={{
            background: `radial-gradient(circle at 35% 30%, ${planet.gradient[planet.gradient.length-1]} 0%, ${planet.gradient[0]} 60%)`,
          }} />
        )}
        <div className="planet-highlight" />
        <div className="planet-shadow" />
        {isSelected && <div className="planet-select-ring" style={{ borderColor: planet.glowColor }} />}
      </div>

      {/* Label */}
      <div className="planet-label" style={{ fontSize: Math.max(0.48, 0.6*scaleFactor)+'rem' }}>
        {planet.nameFr}
      </div>
    </div>
  );
};

export default Planet;
