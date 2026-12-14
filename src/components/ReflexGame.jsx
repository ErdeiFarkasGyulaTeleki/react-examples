import { useState, useRef } from "react";

import "./Reflex.css";

export default function ReflexGame() {
    const [status, setStatus] = useState("idle");
    const [score, setScore] = useState(0);
    const timeStart = useRef(null);

    const startGame = () => {
        setStatus("waiting");
        setTimeout(
            () => {
                setStatus("ready");
                timeStart.current = Date.now();
            },
            Math.random() * 2000 + 1000,
        );
    };

    const targetFire = () => {
        if (status === "ready") {
            setStatus("idle");
            const reactionTime = Date.now() - timeStart.current;
            alert(`Your reaction time is ${reactionTime} ms`);
            setScore(reactionTime);
        } else {
            alert("Wait for the target to appear!");
        }
    };

    return (
        <main>
            <div className="game-container">
                <h1>Reflex Game</h1>
                <button className="start-button" onClick={startGame}>
                    Start Game
                </button>
                <div className={`target ${status}`} onClick={targetFire}></div>
                <div className="score">Score: {score}</div>
            </div>
        </main>
    );
}
