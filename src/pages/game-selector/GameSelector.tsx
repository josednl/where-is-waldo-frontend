import { UserCheck, Feather, Eye, Zap } from 'lucide-react';
import GameCard from 'components/game-card/GameCard';
import rawGames from '@/assets/data/games.json';

type Difficulty = 'Low' | 'Medium' | 'High';
type Game = {
    title: string;
    slug: string;
    imageSrc: string;
    difficulty: Difficulty;
}

const games: Game[] = rawGames.map((game) => ({
    ...game,
    difficulty: game.difficulty as Difficulty,
}));

const difficultyOrder: Record<Difficulty, number> = {
    Low: 1,
    Medium: 2,
    High: 3,
};

const LevelSelect = () => {

    const sortedGames = [...games].sort(
        (a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]
    );
    return (
        <div className="flex items-center justify-center p-4 sm:p-8">

            <div className="max-w-6xl w-full">

                <header className="text-center mb-12">
                    <UserCheck className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
                    <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900">
                        Select Your Level
                    </h1>
                    <p className="text-lg text-gray-500 mt-2">
                        Choose a difficulty based on the number of targets and image complexity.
                    </p>
                </header>

                <div className="grid md:grid-cols-3 gap-8">
                    {sortedGames.map((game, index) => (
                        <GameCard
                            key={index}
                            title={game.title}
                            slug={game.slug}
                            imageSrc={game.imageSrc}
                            difficulty={game.difficulty}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LevelSelect;
