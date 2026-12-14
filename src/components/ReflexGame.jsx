import { useState, useRef, useEffect } from "react";

import "./Reflex.css";

export default function ReflexGame() {
    const [status, setStatus] = useState("idle");
    const [score, setScore] = useState(0);
    const timeStart = useRef(null);
    const waitingTimeout = useRef(null);
    const reactionTimeout = useRef(null);

    useEffect(() => {
        return () => {
            clearTimeout(waitingTimeout.current);
            clearTimeout(reactionTimeout.current);

            setScore(parseInt(sessionStorage.getItem("reflexScore"), 10));
        };
    }, []);

    const startGame = () => {
        clearTimeout(waitingTimeout.current);
        clearTimeout(reactionTimeout.current);
        setStatus("waiting");
        waitingTimeout.current = setTimeout(
            () => {
                setStatus("ready");
                timeStart.current = Date.now();
                reactionTimeout.current = setTimeout(() => {
                    setStatus("idle");
                    setScore(5000);
                    alert("Too slow!");
                }, 5000);
            },
            Math.random() * 2000 + 1000,
        );
    };

    const targetFire = () => {
        if (status === "ready") {
            clearTimeout(reactionTimeout.current);
            setStatus("idle");
            const reactionTime = Date.now() - timeStart.current;
            setScore(reactionTime);
            alert(`Your reaction time is ${reactionTime} ms`);

            sessionStorage.setItem("reflexScore", reactionTime);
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
