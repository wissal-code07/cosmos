import React, { useState, useEffect, useCallback } from 'react';
import { planetsData } from '../data/planets.js';
import './Quiz.css';

const TOTAL = 8;

// Shuffle helper
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

// Generate a question
const makeQuestion = (planet, allPlanets) => {
  const types = ['image', 'stat'];
  const type  = types[Math.floor(Math.random() * types.length)];

  // 4 choices — correct + 3 random others
  const others  = shuffle(allPlanets.filter(p => p.id !== planet.id)).slice(0, 3);
  const choices = shuffle([planet, ...others]);

  if (type === 'image') {
    return {
      type: 'image',
      question: 'Quelle est cette planète ?',
      hint: null,
      correct: planet,
      choices,
    };
  }

  // stat question
  const statPicks = [
    { label: `Cette planète possède ${planet.moons} lune${planet.moons !== 1 ? 's' : ''}.`, key: 'moons' },
    { label: `Sa température de surface est de ${planet.temperature}.`, key: 'temp' },
    { label: `Elle est à ${planet.distance} du Soleil.`, key: 'dist' },
    { label: `Son diamètre est de ${planet.diameter}.`, key: 'diam' },
  ];
  const stat = statPicks[Math.floor(Math.random() * statPicks.length)];
  return {
    type: 'stat',
    question: 'Quelle planète correspond à ces caractéristiques ?',
    hint: stat.label,
    correct: planet,
    choices,
  };
};

const Quiz = () => {
  const [questions,  setQuestions]  = useState([]);
  const [current,    setCurrent]    = useState(0);
  const [score,      setScore]      = useState(0);
  const [answered,   setAnswered]   = useState(null); // null | { chosen, correct }
  const [finished,   setFinished]   = useState(false);
  const [history,    setHistory]    = useState([]);   // { planet, correct }[]
  const [timer,      setTimer]      = useState(0);
  const [totalTime,  setTotalTime]  = useState(0);

  const startQuiz = useCallback(() => {
    const order   = shuffle(planetsData).slice(0, TOTAL);
    const qs      = order.map(p => makeQuestion(p, planetsData));
    setQuestions(qs);
    setCurrent(0);
    setScore(0);
    setAnswered(null);
    setFinished(false);
    setHistory([]);
    setTimer(0);
    setTotalTime(0);
  }, []);

  useEffect(() => { startQuiz(); }, [startQuiz]);

  // Timer
  useEffect(() => {
    if (finished || answered) return;
    const id = setInterval(() => setTimer(t => t + 1), 1000);
    return () => clearInterval(id);
  }, [finished, answered, current]);

  const handleAnswer = (chosen) => {
    if (answered) return;
    const q       = questions[current];
    const isRight = chosen.id === q.correct.id;
    if (isRight) setScore(s => s + 1);
    setAnswered({ chosen, correct: q.correct });
    setHistory(h => [...h, { planet: q.correct, isRight }]);
    setTotalTime(t => t + timer);
  };

  const nextQuestion = () => {
    if (current + 1 >= TOTAL) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setAnswered(null);
      setTimer(0);
    }
  };

  if (!questions.length) return <div className="quiz-loading">Chargement…</div>;

  if (finished) return (
    <Results
      score={score}
      total={TOTAL}
      history={history}
      totalTime={totalTime}
      onRestart={startQuiz}
    />
  );

  const q = questions[current];

  return (
    <div className="quiz-view">
      <div className="quiz-header">
        <p className="quiz-eyebrow">QUIZ COSMIQUE</p>
        <h2 className="quiz-title">Connais-tu le Système Solaire ?</h2>
        <div className="quiz-meta">
          <div className="quiz-progress-wrap">
            <div className="quiz-progress-bar" style={{ width: `${((current) / TOTAL) * 100}%` }} />
          </div>
          <div className="quiz-meta-row">
            <span className="quiz-count">{current + 1} / {TOTAL}</span>
            <span className="quiz-score-live">Score : {score}</span>
            <span className="quiz-timer">⏱ {timer}s</span>
          </div>
        </div>
      </div>

      <div className="quiz-card">
        {/* Image clue */}
        {q.type === 'image' && (
          <div className="quiz-planet-img-wrap">
            <div className="quiz-planet-sphere">
              <img src={`/planets/${q.correct.id}.jpg`} alt="?" className="quiz-planet-texture" />
              <div className="quiz-planet-highlight" />
              <div className="quiz-planet-shadow-ov" />
              {!answered && <div className="quiz-planet-blur" />}
            </div>
            {!answered && <p className="quiz-blur-hint">Quelle est cette planète ?</p>}
            {answered && (
              <p className="quiz-revealed-name" style={{ color: q.correct.glowColor }}>
                {q.correct.nameFr}
              </p>
            )}
          </div>
        )}

        {/* Stat clue */}
        {q.type === 'stat' && (
          <div className="quiz-stat-clue">
            <div className="quiz-stat-icons">🔭</div>
            <p className="quiz-stat-question">{q.question}</p>
            <p className="quiz-stat-hint">{q.hint}</p>
          </div>
        )}

        {/* Question */}
        <p className="quiz-question">{q.question}</p>

        {/* Choices */}
        <div className="quiz-choices">
          {q.choices.map(planet => {
            let cls = 'quiz-choice';
            if (answered) {
              if (planet.id === q.correct.id)            cls += ' correct';
              else if (planet.id === answered.chosen.id) cls += ' wrong';
              else                                        cls += ' dimmed';
            }
            return (
              <button key={planet.id} className={cls} onClick={() => handleAnswer(planet)} disabled={!!answered}>
                <div className="qc-sphere-wrap">
                  <div className="qc-sphere" style={{
                    background: `radial-gradient(circle at 35% 30%, ${planet.gradient[planet.gradient.length-1]} 0%, ${planet.gradient[0]} 65%)`,
                    boxShadow: `inset -5px -3px 10px rgba(0,0,0,0.7), 0 0 12px ${planet.glowColor}44`,
                  }}>
                    <img src={`/planets/${planet.id}.jpg`} alt={planet.nameFr} className="qc-img" onError={e=>e.target.style.display='none'}/>
                    <div className="qc-highlight"/><div className="qc-shadow"/>
                  </div>
                </div>
                <span className="qc-name">{planet.nameFr}</span>
                {answered && planet.id === q.correct.id && <span className="qc-badge correct-badge">✓</span>}
                {answered && planet.id === answered.chosen.id && planet.id !== q.correct.id && <span className="qc-badge wrong-badge">✗</span>}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {answered && (
          <div className={`quiz-feedback ${answered.chosen.id === q.correct.id ? 'feedback-correct' : 'feedback-wrong'}`}>
            <p className="fb-text">
              {answered.chosen.id === q.correct.id
                ? `🎉 Bravo ! C'est bien ${q.correct.nameFr} !`
                : `❌ C'était ${q.correct.nameFr}`}
            </p>
            <p className="fb-fact">{q.correct.description}</p>
            <button className="quiz-next-btn" onClick={nextQuestion}>
              {current + 1 >= TOTAL ? 'Voir les résultats →' : 'Question suivante →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const Results = ({ score, total, history, totalTime, onRestart }) => {
  const pct = Math.round((score / total) * 100);
  const grade = pct === 100 ? '🏆 Parfait !' : pct >= 75 ? '🌟 Excellent !' : pct >= 50 ? '👍 Bien !' : '🚀 Continue !';

  return (
    <div className="quiz-results">
      <div className="results-hero">
        <p className="res-eyebrow">RÉSULTATS</p>
        <div className="res-score-ring">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8"/>
            <circle
              cx="60" cy="60" r="52" fill="none"
              stroke="var(--nebula-purple)" strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 52 * pct / 100} ${2 * Math.PI * 52 * (1 - pct/100)}`}
              strokeDashoffset={2 * Math.PI * 52 * 0.25}
              strokeLinecap="round"
            />
          </svg>
          <div className="res-score-inner">
            <span className="res-score-num">{score}/{total}</span>
            <span className="res-score-pct">{pct}%</span>
          </div>
        </div>
        <p className="res-grade">{grade}</p>
        <p className="res-time">Temps total : {totalTime}s · Moyenne : {Math.round(totalTime/total)}s/question</p>
      </div>

      <div className="res-history">
        {history.map((item, i) => (
          <div key={i} className={`res-item ${item.isRight ? 'res-right' : 'res-wrong'}`}>
            <div className="res-item-sphere" style={{
              background: `radial-gradient(circle at 35% 30%, ${item.planet.gradient[item.planet.gradient.length-1]} 0%, ${item.planet.gradient[0]} 65%)`,
              boxShadow: `inset -4px -2px 8px rgba(0,0,0,0.7)`,
            }}>
              <img src={`/planets/${item.planet.id}.jpg`} alt={item.planet.nameFr} className="res-img" onError={e=>e.target.style.display='none'}/>
              <div className="res-item-highlight"/><div className="res-item-shadow"/>
            </div>
            <span className="res-item-name">{item.planet.nameFr}</span>
            <span className="res-item-badge">{item.isRight ? '✓' : '✗'}</span>
          </div>
        ))}
      </div>

      <button className="res-restart-btn" onClick={onRestart}>
        🔄 Rejouer
      </button>
    </div>
  );
};

export default Quiz;
