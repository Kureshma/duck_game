import React, { useState, useEffect, useRef, useCallback } from 'react';
import Duck from './Duck';
import Bread from './Bread';

const GAME_WIDTH = window.innerWidth;
const GAME_HEIGHT = window.innerHeight;
const GROUND_HEIGHT = 80;
const DUCK_WIDTH = 60;
const DUCK_HEIGHT = 60; // Approximate collision box height
const BREAD_SIZE = 30;

const GameArea = ({ score, setScore, lives, setLives, onGameOver }) => {
    const [duckX, setDuckX] = useState(GAME_WIDTH / 2);
    const [breads, setBreads] = useState([]);

    // Refs for requestAnimationFrame loops
    const requestRef = useRef();
    const duckSpeedRef = useRef(0);
    const breadsRef = useRef([]); // Keep track of latest breads without triggering re-renders constantly
    const duckXRef = useRef(GAME_WIDTH / 2); // Avoid dependency loops

    // Controls
    const IS_MOBILE = GAME_WIDTH < 768;
    const duckMoveSpeed = IS_MOBILE ? 8 : 10;
    const maxBreads = score > 10 ? 5 : score > 5 ? 3 : 2; // Difficulty scaling

    // Handle Keyboard Input
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowLeft') duckSpeedRef.current = -duckMoveSpeed;
            if (e.key === 'ArrowRight') duckSpeedRef.current = duckMoveSpeed;
        };
        const handleKeyUp = (e) => {
            if (e.key === 'ArrowLeft' && duckSpeedRef.current < 0) duckSpeedRef.current = 0;
            if (e.key === 'ArrowRight' && duckSpeedRef.current > 0) duckSpeedRef.current = 0;
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, [duckMoveSpeed]);

    // Mobile Controls
    const moveLeft = () => duckSpeedRef.current = -duckMoveSpeed;
    const moveRight = () => duckSpeedRef.current = duckMoveSpeed;
    const stopMove = () => duckSpeedRef.current = 0;

    // The actual Game Loop
    const gameLoop = useCallback(() => {
        // 1. Move Duck
        let newDuckX = duckXRef.current + duckSpeedRef.current;

        // Bounds checking
        if (newDuckX < DUCK_WIDTH / 2) newDuckX = DUCK_WIDTH / 2;
        if (newDuckX > GAME_WIDTH - DUCK_WIDTH / 2) newDuckX = GAME_WIDTH - DUCK_WIDTH / 2;

        duckXRef.current = newDuckX;
        setDuckX(newDuckX);

        // 2. Move Bread & Check Collisions
        let currentBreads = [...breadsRef.current];
        let newBreads = [];
        let scoreIncrement = 0;
        let lifeDecrement = 0;

        for (let i = 0; i < currentBreads.length; i++) {
            let b = currentBreads[i];

            // Increase falling speed slightly based on score
            const fallSpeed = 3 + (score * 0.2);
            b.y += fallSpeed;

            // Collision detection
            const duckHitboxTop = GAME_HEIGHT - GROUND_HEIGHT - DUCK_HEIGHT;
            const duckHitboxLeft = newDuckX - (DUCK_WIDTH / 2);
            const duckHitboxRight = newDuckX + (DUCK_WIDTH / 2);

            // Simple AABB collision
            const isCaught =
                b.y + BREAD_SIZE > duckHitboxTop && // Bread reaches duck height
                b.y < duckHitboxTop + DUCK_HEIGHT &&
                b.x + BREAD_SIZE > duckHitboxLeft && // Bread left edge is past duck left edge
                b.x < duckHitboxRight; // Bread right edge is before duck right edge

            if (isCaught) {
                // Yum!
                scoreIncrement++;
                // Don't push to newBreads, so it gets removed and despawns
            }
            else if (b.y > GAME_HEIGHT - GROUND_HEIGHT) {
                // Hit the ground
                lifeDecrement++;
            }
            else {
                // Keep falling
                newBreads.push(b);
            }
        }

        // Spawn new bread occasionally
        if (newBreads.length < maxBreads && Math.random() < 0.02) {
            newBreads.push({
                id: Math.random().toString(),
                x: Math.max(BREAD_SIZE, Math.random() * (GAME_WIDTH - BREAD_SIZE)),
                y: -BREAD_SIZE // start above screen
            });
        }

        breadsRef.current = newBreads;
        setBreads(newBreads);

        if (scoreIncrement > 0) {
            setScore(s => s + scoreIncrement);
        }

        if (lifeDecrement > 0) {
            setLives(l => {
                const nextLives = l - lifeDecrement;
                if (nextLives <= 0) {
                    // Delay game over slightly so render finishes
                    setTimeout(() => onGameOver(), 0);
                    return 0;
                }
                return nextLives;
            });
        }

        // Continue loop if not game over
        requestRef.current = requestAnimationFrame(gameLoop);

    }, [score, setScore, setLives, onGameOver, maxBreads]);

    // Start/Stop Loop
    useEffect(() => {
        requestRef.current = requestAnimationFrame(gameLoop);
        return () => cancelAnimationFrame(requestRef.current);
    }, [gameLoop]);

    // Background clouds
    const clouds = Array.from({ length: 5 }).map((_, i) => (
        <div
            key={i}
            className="cloud"
            style={{
                top: `${Math.random() * 40}%`,
                left: `${Math.random() * 100}%`,
                transform: `scale(${0.5 + Math.random() * 1})`,
                animationDelay: `${Math.random() * 5}s`
            }}
        ></div>
    ));

    return (
        <>
            {clouds}
            <Duck positionX={duckX} />
            {breads.map(b => (
                <Bread key={b.id} item={b} />
            ))}

            {IS_MOBILE && (
                <div className="mobile-controls">
                    <button
                        className="control-btn"
                        onTouchStart={moveLeft}
                        onTouchEnd={stopMove}
                    >
                        ⬅️
                    </button>
                    <button
                        className="control-btn"
                        onTouchStart={moveRight}
                        onTouchEnd={stopMove}
                    >
                        ➡️
                    </button>
                </div>
            )}
        </>
    );
};

export default GameArea;
