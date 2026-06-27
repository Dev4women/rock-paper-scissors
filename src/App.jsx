import { useState } from "react";
import "./App.css";

const choices = ["Rock", "Paper", "Scissors"];

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function determineWinner(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "It's a draw!";
  }

  const winConditions = {
    Rock: "Scissors",
    Paper: "Rock",
    Scissors: "Paper",
  };

  if (winConditions[playerChoice] === computerChoice) {
    return "You win!";
  }

  return "You lose!";
}

function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);

  function handlePlayerChoice(choice) {
    const computer = getComputerChoice();
    const winner = determineWinner(choice, computer);

    setPlayerChoice(choice);
    setComputerChoice(computer);
    setResult(winner);
  }

  function handleReset() {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
  }

  return (
    <div className="app">
      <h1>Rock, Paper, Scissors</h1>

      <div className="choices">
        {choices.map((choice) => (
          <button key={choice} onClick={() => handlePlayerChoice(choice)}>
            {choice}
          </button>
        ))}
      </div>

      {playerChoice && (
        <div className="result-area">
          <p>You chose: <strong>{playerChoice}</strong></p>
          <p>Computer chose: <strong>{computerChoice}</strong></p>
          <h2 className="result-text">{result}</h2>
          <button className="reset-button" onClick={handleReset}>
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}

export default App;