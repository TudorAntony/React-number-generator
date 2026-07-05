import { useState } from 'react';
import './RandomNumber.css';

function RandomNumber() {
  const [number, setNumber] = useState(null);

  const MIN = 1;
  const MAX = 100;

  const handleGenerate = () => {
    const randomNum = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
    setNumber(randomNum);
  };

  return (
    <div className="rng-container">
      <h1>Random Number Generator</h1>

      <div className="number-display">
        {number === null ? (
          <p className="placeholder-message">No number generated yet</p>
        ) : (
          <p className="number-value">{number}</p>
        )}
      </div>

      <p className="range-note">Range: {MIN} - {MAX}</p>

      <button onClick={handleGenerate} className="btn btn-generate">
        Generate Random Number
      </button>
    </div>
  );
}

export default RandomNumber;