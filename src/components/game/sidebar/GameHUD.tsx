import { useGameHUD } from "@/hooks/useGameHUD";
import CharacterItem from "components/game/sidebar/characterItem";
import { Characters } from "@/types/Characters";
import { Eye, EyeOff, Crosshair } from "lucide-react";

type CharacterFound = Characters & { found: boolean };

type Props = {
  characters?: CharacterFound[];
  time: number;
  onCenterImage?: () => void;
  className?: string;
};

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
};

const GameHUD = ({
  characters = [],
  time,
  onCenterImage,
  className = "",
}: Props) => {
  const { isVisible, toggleVisibility, foundCount, totalCount } =
    useGameHUD(characters);

  if (!isVisible) {
    return (
      <button
        onClick={toggleVisibility}
        className="fixed bottom-4 right-4 p-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:ring-opacity-50"
        aria-label="Mostrar HUD"
        title="Mostrar HUD"
      >
        <Eye className="w-6 h-6" />
      </button>
    );
  }

  return (
    <aside
      role="complementary"
      aria-label="Game heads-up display"
      className={`fixed top-4 right-4 w-full max-w-xs bg-white dark:bg-gray-800 dark:text-gray-100 p-4 rounded-xl shadow-2xl flex flex-col space-y-4 z-50 transition-all duration-300 transform translate-y-0 opacity-100 ${className}`}
    >
      <header className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold flex items-center">
          Targets ({foundCount}/{totalCount})
        </h2>
        <button
          onClick={toggleVisibility}
          className="p-1 text-red-600 rounded-full hover:bg-red-100 dark:hover:bg-red-900 transition focus:outline-none focus:ring-2 focus:ring-red-400"
          aria-label="Ocultar HUD"
          title="Ocultar HUD"
        >
          <EyeOff className="w-5 h-5" />
        </button>
      </header>

      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
        <div
          className="bg-green-500 h-2.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${(foundCount / totalCount) * 100}%` }}
          role="progressbar"
          aria-valuenow={foundCount}
          aria-valuemin={0}
          aria-valuemax={totalCount}
        />
      </div>

      <ul className="space-y-2 overflow-y-auto max-h-[200px] pr-2">
        {totalCount === 0 && (
          <li className="text-sm italic text-gray-500 dark:text-gray-400 p-2 text-center">
            No characters have been loaded.
          </li>
        )}
        {characters
          .sort((a, b) => (a.found === b.found ? 0 : a.found ? 1 : -1))
          .map((char) => (
            <li
              key={char.id}
              className={`p-1 rounded transition-all duration-300 ${
                char.found
                  ? "opacity-60 bg-green-50 dark:bg-gray-700/50"
                  : "hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              <CharacterItem character={char} />
            </li>
          ))}
      </ul>

      <footer className="pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col items-center space-y-3">
        <div
          className="text-gray-900 dark:text-white flex flex-col items-center"
          aria-live="polite"
        >
          <span className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
            Time elapsed
          </span>
          <div className="font-mono font-extrabold text-5xl tracking-wider select-none">
            {formatTime(time)}
          </div>
        </div>

        {onCenterImage && (
          <button
            onClick={onCenterImage}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:ring-opacity-50"
            aria-label="Center Image"
            title="Recenter the game image"
          >
            <Crosshair className="w-5 h-5" />
            <span>Center Image</span>
          </button>
        )}
      </footer>
    </aside>
  );
};

export default GameHUD;
