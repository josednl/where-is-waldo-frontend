import { useState, useEffect, useRef } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import StartScreen from "components/game/start/StartScreen";
import ImageZoomArea from "components/game/image-area/ImageZoomArea";
import GameHUD from "@/components/game/sidebar/GameHUD";
import { GameData } from "@/types/GameData";

const Game = () => {
    const game = useLoaderData() as GameData;
    const [started, setStarted] = useState(false);
    const [time, setTime] = useState(0);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        if (started) {
            timerRef.current = setInterval(() => {
                setTime((t) => t + 1);
            }, 1000);
        }
        return () => {
            if (timerRef.current !== null) {
                clearInterval(timerRef.current);
            }
        };
    }, [started]);

    const handleStart = () => {
        setStarted(true);
        setTime(0);
    };

    if (!started) {
        return <StartScreen onStart={handleStart} title={game.name} />;
    }

    return (
        <div className="relative w-screen h-screen overflow-hidden">
            <ImageZoomArea slug={game.slug} imageUrl={game.imageUrl} characters={game.characters} />
            <GameHUD
                characters={game.characters}
                time={time}
                className="fixed top-50 right-5 w-72 bg-white bg-opacity-80 shadow-lg rounded-lg p-5 z-50"
            />
        </div>
    );
}

export default Game;
