import { UserCheck } from 'lucide-react';
import GameCard from 'components/game-card/GameCard';
import { GameData } from '@/types/GameData';
import { useLoaderData } from 'react-router-dom';

const LevelSelect = () => {
    const games = useLoaderData() as GameData[];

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
                    {games.map((game) => (
                        <GameCard
                            key={game.id}
                            slug={game.slug}
                            title={game.name}
                            imageSrc={game.imageUrl}
                            difficulty={game.difficulty}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LevelSelect;
