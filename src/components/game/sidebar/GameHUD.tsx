import CharacterItem from 'components/game/sidebar/characterItem';
import { Characters } from '@/types/Characters';

type Props = {
  characters?: Characters[];
  time: number;
  className?: string;
};

const GameHUD = ({ characters, time, className = "" }: Props) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  return (
    <div
      className={`w-[250px] bg-white p-5 shadow-lg flex flex-col justify-between ${className}`}
    >
      <div>
        <h2 className="mb-4 text-lg font-semibold">Characters to look for:</h2>
        {characters?.map((char) => (
          <CharacterItem key={char.name} character={char} />
        ))}
      </div>

      <div className="text-center font-bold text-2xl">
        Timer: {formatTime(time)}
      </div>
    </div>
  );
};

export default GameHUD;
