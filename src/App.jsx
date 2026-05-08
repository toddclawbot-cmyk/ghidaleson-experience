import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { scenarios } from './data/scenarios';
import './App.css';

function App() {
  const [gameState, setGameState] = useState('start'); // start, playing, result, end
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [sessionScenarios, setSessionScenarios] = useState([]);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [totalPossible, setTotalPossible] = useState(0);

  useEffect(() => {
    // Shuffle and pick 10 scenarios for each session
    const shuffled = [...scenarios].sort(() => Math.random() - 0.5);
    setSessionScenarios(shuffled.slice(0, 10));
    setTotalPossible(shuffled.slice(0, 10).reduce((acc, s) => acc + Math.max(s.choiceA.points, s.choiceB.points), 0));
  }, []);

  const startGame = () => {
    const shuffled = [...scenarios].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, 10);
    setSessionScenarios(picked);
    setTotalPossible(picked.reduce((acc, s) => acc + Math.max(s.choiceA.points, s.choiceB.points), 0));
    setCurrentIndex(0);
    setScore(0);
    setGameState('playing');
    setSelectedChoice(null);
    setShowResult(false);
  };

  const handleChoice = (choice) => {
    setSelectedChoice(choice);
    setShowResult(true);
    setScore(prev => prev + choice.points);
  };

  const nextScenario = () => {
    if (currentIndex + 1 >= sessionScenarios.length) {
      setGameState('end');
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedChoice(null);
      setShowResult(false);
    }
  };

  const getScoreTier = () => {
    const percentage = (score / totalPossible) * 100;
    if (percentage >= 80) return { title: "Dad Reflex Legend", emoji: "🏆", message: "Todd who? You're basically a parent whisperer at this point." };
    if (percentage >= 60) return { title: "Decent Dad Energy", emoji: "👍", message: "You've got the basics down. The kids don't always cry at weddings." };
    if (percentage >= 40) return { title: "Learning Curve", emoji: "📚", message: "The kids survived, mostly. The hamster was a mistake though." };
    return { title: "Survival Mode", emoji: "🍼", message: "You tried. The bar was low. Next time, maybe check the calendar?" };
  };

  const currentScenario = sessionScenarios[currentIndex];

  return (
    <div className="app">
      <div className="score-display">
        <span className="score-label">DAD REFLEX</span>
        <span className="score-value">{score}</span>
        <span className="score-max">/ {totalPossible}</span>
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'start' && (
          <motion.div
            key="start"
            className="screen start-screen"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="title-container">
              <motion.div 
                className="title-emoji"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                👨‍👧‍👦
              </motion.div>
              <motion.h1 
                className="main-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                The Ghidaleson Experience
              </motion.h1>
              <motion.p 
                className="subtitle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                Navigate the daily chaos of being a<br />
                <span className="highlight">Salesforce SE Director</span>, husband to Cassie,<br />
                and dad to Keira (5) & Miles (3)
              </motion.p>
            </div>
            
            <motion.button
              className="start-button"
              onClick={startGame}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              START THE DAY 🚀
            </motion.button>

            <motion.div 
              className="credits"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              A game of decisions, chaos & dad jokes
            </motion.div>
          </motion.div>
        )}

        {gameState === 'playing' && currentScenario && (
          <motion.div
            key={currentScenario.id}
            className="screen scenario-screen"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
          >
            <div className="scenario-header">
              <span className="scenario-number">{currentIndex + 1}/10</span>
              <span className={`tag ${currentScenario.tag}`}>{currentScenario.tag}</span>
            </div>

            <motion.div 
              className="scenario-emoji"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {currentScenario.emoji}
            </motion.div>

            <h2 className="scenario-title">{currentScenario.title}</h2>
            
            <p className="scenario-text">{currentScenario.situation}</p>

            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div 
                  className="choices"
                  key="choices"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.button
                    className="choice-button"
                    onClick={() => handleChoice(currentScenario.choiceA)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="choice-label">A</span>
                    <span className="choice-text">{currentScenario.choiceA.text}</span>
                    <span className="choice-points">+{currentScenario.choiceA.points}</span>
                  </motion.button>

                  <motion.button
                    className="choice-button choice-b"
                    onClick={() => handleChoice(currentScenario.choiceB)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="choice-label">B</span>
                    <span className="choice-text">{currentScenario.choiceB.text}</span>
                    <span className="choice-points">+{currentScenario.choiceB.points}</span>
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div 
                  className="result-container"
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="result-points">
                    +{selectedChoice.points} points
                  </div>
                  <p className="result-text">
                    {selectedChoice === currentScenario.choiceA 
                      ? currentScenario.resultA 
                      : currentScenario.resultB}
                  </p>
                  <motion.button
                    className="next-button"
                    onClick={nextScenario}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {currentIndex + 1 >= sessionScenarios.length ? 'SEE RESULTS' : 'NEXT SCENARIO →'}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {gameState === 'end' && (
          <motion.div
            key="end"
            className="screen end-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <motion.div 
              className="final-emoji"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 150 }}
            >
              {getScoreTier().emoji}
            </motion.div>
            
            <h2 className="final-title">{getScoreTier().title}</h2>
            
            <div className="final-score">
              <span className="final-score-value">{score}</span>
              <span className="final-score-divider">/</span>
              <span className="final-score-max">{totalPossible}</span>
            </div>
            
            <p className="final-message">{getScoreTier().message}</p>

            <motion.button
              className="restart-button"
              onClick={startGame}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              PLAY AGAIN 🔄
            </motion.button>

            <div className="share-section">
              <p className="share-text">Share your score:</p>
              <div className="share-buttons">
                <a 
                  href={`https://twitter.com/intent/tweet?text=I+scored+${score}+points+in+%22The+Ghidaleson+Experience%22!+Can+you+do+better%3F+%F0%9F%91%A8%E2%80%8D%F0%9D%A4%BF`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="share-button twitter"
                >
                  𝕏 Share
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
