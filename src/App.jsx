import React, { useState } from 'react';
import './App.css';
import GameArea from './components/GameArea';

function App() {
  const [gameState, setGameState] = useState('START'); 
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);

  const startGame = () => {
    setScore(0);
    setLives(3);
    setGameState('PLAYING');
  };

  const gameOver = () => {
    setGameState('GAME_OVER');
  };

  return (
    <div className="app-container">
      {gameState === 'START' && (
        <div className="game-screen">
          <h1 className="title">FEED THE QUACK!</h1>
          <button className="game-btn" onClick={startGame}>Play Now</button>
        </div>
      )}

      {gameState === 'PLAYING' && (
        <>
          <div className="score-display">Score: {score}</div>
          <div className="lives-display">
            Lives:
            {[...Array(lives)].map((_, i) => (
              <span key={i} className="heart">❤️</span>
            ))}
          </div>
          <GameArea
            score={score}
            setScore={setScore}
            lives={lives}
            setLives={setLives}
            onGameOver={gameOver}
          />
        </>
      )}

      {gameState === 'GAME_OVER' && (
        <div className="game-screen">
          <h1 className="title">Oh No!</h1>
          <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>You scored: {score}</h2>
          <button className="game-btn" onClick={startGame}>Play Again</button>
        </div>
      )}
      <div className="ground"></div>
    </div>
  );
}

export default App;
