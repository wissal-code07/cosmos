import React, { useState, useEffect } from 'react';
import './App.css';
import SolarSystem from './components/SolarSystem.jsx';
import PlanetDetail from './components/PlanetDetail.jsx';
import Navbar from './components/Navbar.jsx';
import StarField from './components/StarField.jsx';
import PlanetList from './components/PlanetList.jsx';
import Comparator from './components/Comparator.jsx';
import Quiz from './components/Quiz.jsx';

function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  // 'solar' | 'list' | 'comparator' | 'quiz'
  const [activeView, setActiveView] = useState('solar');
  const [isLoaded, setIsLoaded]     = useState(false);
  const [speed, setSpeed]           = useState(1); // orbital speed multiplier

  useEffect(() => { setTimeout(() => setIsLoaded(true), 500); }, []);

  return (
    <div className={`app ${isLoaded ? 'loaded' : ''}`}>
      {/* Nebula background */}
      <div className="nebula-bg" />

      <StarField />
      <Navbar activeView={activeView} setActiveView={setActiveView} />

      <main className="main-content">
        {activeView === 'solar' && (
          <div className="solar-view">
            <div className="hero-text">
              <p className="hero-eyebrow">NASA · EXPLORATION</p>
              <h1 className="hero-title">
                SOLAR<br />
                <span className="hero-title-accent">SYSTEM</span>
              </h1>
              <p className="hero-subtitle">
                Explorez les merveilles de notre voisinage cosmique
              </p>
            </div>
            <SolarSystem
              onPlanetClick={setSelectedPlanet}
              selectedPlanet={selectedPlanet}
              speed={speed}
              setSpeed={setSpeed}
            />
          </div>
        )}

        {activeView === 'list' && (
          <PlanetList onPlanetClick={setSelectedPlanet} />
        )}

        {activeView === 'comparator' && (
          <Comparator />
        )}

        {activeView === 'quiz' && (
          <Quiz />
        )}
      </main>

      {selectedPlanet && (
        <PlanetDetail
          planet={selectedPlanet}
          onClose={() => setSelectedPlanet(null)}
        />
      )}
    </div>
  );
}

export default App;
