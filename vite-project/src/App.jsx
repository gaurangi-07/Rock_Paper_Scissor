import { useState } from "react";
import './App.css';

function App() {
  const [userMove, setUserMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [result, setResult] = useState("Choose your move!");

  const handleClick = (_userMove) => {
    setUserMove(_userMove);

    // Generate computer move
    let randomNum = Math.random();
    let compMove = "";

    if (randomNum < 0.34) {
      compMove = "ROCK";
    } else if (randomNum < 0.67) {
      compMove = "PAPER";
    } else {
      compMove = "SCISSOR";
    }

    setComputerMove(compMove);

    if (_userMove === compMove) {
      setResult("IT'S A TIE!");
      return;
    }

    if (
      (_userMove === "ROCK" && compMove === "SCISSOR") ||
      (_userMove === "PAPER" && compMove === "ROCK") ||
      (_userMove === "SCISSOR" && compMove === "PAPER")
    ) {
      setUserScore((prev) => prev + 1);
      setResult("YOU WIN!");
    } else {
      setComputerScore((prev) => prev + 1);
      setResult("YOU LOSE!");
    }
  };

  return (
    <div className="game-container">
      <h1>Rock Paper Scissors</h1>
      
      <div className="scoreboard">
        <div className="score-box">
          <p>Computer</p>
          <h2>{computerScore}</h2>
        </div>
        <div className="score-box">
          <p>User</p>
          <h2>{userScore}</h2>
        </div>
      </div>

      <div className="battleground">
        <div className="move-display">
          <span>{computerMove || "?"}</span>
          <p>Computer</p>
        </div>
        <div className="vs">VS</div>
        <div className="move-display">
          <span>{userMove || "?"}</span>
          <p>You</p>
        </div>
      </div>

      <h3 className="result-text">{result}</h3>

      <div className="button-group">
        <button className="move-btn" onClick={() => handleClick("ROCK")}>🪨</button>
        <button className="move-btn" onClick={() => handleClick("PAPER")}>📄</button>
        <button className="move-btn" onClick={() => handleClick("SCISSOR")}>✂️</button>
      </div>
      
      <button className="reset-btn" onClick={() => window.location.reload()}>Reset Game</button>
    </div>
  );
}

export default App;