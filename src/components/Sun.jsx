import React, { useState } from 'react';
import './Sun.css';

const Sun = ({ scale = 1 }) => {
  const size = 100 * scale;
  const [imgError, setImgError] = useState(false);

  return (
    <div className="sun-container" style={{ width: size, height: size }}>
      {/* Outer corona layers */}
      <div className="sun-corona-3" style={{ width: size*3.2, height: size*3.2 }} />
      <div className="sun-corona-2" style={{ width: size*2.4, height: size*2.4 }} />
      <div className="sun-corona-1" style={{ width: size*1.7, height: size*1.7 }} />

      {/* Sphere */}
      <div className="sun-body" style={{ width: size, height: size }}>
        {!imgError ? (
          <img
            src="/planets/sun.jpg"
            alt="Soleil"
            className="sun-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="sun-fallback" />
        )}
        {/* Bright hotspot overlay */}
        <div className="sun-hotspot" />
        {/* Edge darkening */}
        <div className="sun-limb" />
      </div>

      {/* Flares */}
      <div className="sun-flare sf1" style={{ width: size*0.15, height: size*0.15 }} />
      <div className="sun-flare sf2" style={{ width: size*0.12, height: size*0.12 }} />
      <div className="sun-flare sf3" style={{ width: size*0.10, height: size*0.10 }} />

      <span className="sun-label" style={{
        fontSize: Math.max(0.45, 0.62*scale) + 'rem',
        top: size * 0.68,
      }}>
        SOLEIL
      </span>
    </div>
  );
};

export default Sun;
