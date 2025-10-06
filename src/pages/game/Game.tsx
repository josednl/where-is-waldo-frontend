import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import StartScreen from "components/game/start/StartScreen";
import ImageZoomArea from "components/game/image-area/ImageZoomArea";
import GameHUD from "@/components/game/sidebar/GameHUD";
import games from 'assets/data/games.json';

// type GameData = {
//     name: string;
//     slug: string;
//     filename: string;
//     link: string;
//     difficulty: string;
//     data: {
//         image: {
//             width: number;
//             height: number;
//         };
//         characters: {
//             name: string;
//             imageName: string;
//             points: {
//                 name: string;
//                 x: number;
//                 y: number;
//             };
//         };
//     };
// };

const Game = () => {
    const [started, setStarted] = useState(false);
    const [time, setTime] = useState(0);
    const timerRef = useRef<number | null>(null);
    const { slug } = useParams<{ slug: string }>();
    const selectedGame = games.find(j => j.slug === slug);
    if (!selectedGame) {
        return (
            <div className="h-screen flex items-center justify-center text-xl text-red-500">
                Error: Game "{slug}" not found.
            </div>
        );
    }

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
        return <StartScreen onStart={handleStart} title={selectedGame.title} />;
    }

    return (
        <div className="relative w-screen h-screen overflow-hidden">
            {selectedGame && (
                <ImageZoomArea imageUrl={selectedGame.imageSrc} characters={selectedGame.characters} />
            )}
            <GameHUD
                characters={selectedGame?.characters}
                time={time}
                className="fixed top-50 right-5 w-72 bg-white bg-opacity-80 shadow-lg rounded-lg p-5 z-50"
            />
        </div>
    );
}

export default Game;
