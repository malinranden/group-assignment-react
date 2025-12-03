import React, { useState } from 'react';

const choices = ['rock', 'paper', 'scissors'];

const Game = () => {
    const [playerChoice, setPlayerChoice] = useState("");
    const [computerChoice, setComputerChoice] = useState("");
    const [result, setResult] = useState("");
    const [score, setScore] = useState({player: 0, computer: 0});

    const play = (choice) => {
        const computer = choices [Math.floor(Math.random() *3)];
        setPlayerChoice(choice);
        setComputerChoice(computer);

        if (choice === computer) {
            setResult("It's a tie!");
        } else if (
            (choice === 'rock' && computer === 'scissors') ||
            (choice === 'paper' && computer === 'rock') ||
            (choice === 'scissors' && computer === 'paper')
        ) {
    
            setResult("You win!");
            setScore({...score, player: score.player + 1});

        } else {

            setResult("Computer wins!");
            setScore({...score, computer: score.computer + 1});

        } 
         } ;

         return (
        <div style ={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Rock Paper Scissors</h2>
            <div>
                {choices.map((choice) => (
                    <button key={choice} onClick={() => play(choice)} style={{ margin: '10px 20px' }}>
                        {choice}
                    </button>
                ))}
            </div>
            {playerChoice &&(
                <div style= {{ marginTop: '20px' }}>
                    <p>Your choice: {playerChoice}</p>
                    <p>Computer's choice: {computerChoice}</p>
                    <h3>{result}</h3>
                    <p>Score - You: {score.player} | Computer: {score.computer}</p>
                </div>
            )}
        </div>

    );
};
export default Game;




         



    