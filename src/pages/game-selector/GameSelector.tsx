import { UserCheck } from 'lucide-react';
import GameCard from 'components/game-card/GameCard';
import { GameData } from '@/types/GameData';
import { useLoaderData, useNavigation } from 'react-router-dom';
import LoadingSpinner from 'components/common/LoadingSpinner';

const GameSelector = () => {
  const games = useLoaderData() as GameData[];
  const navigation = useNavigation();

  if (navigation.state === 'loading') {
    return  <LoadingSpinner message='Loading games...' />;
  }

  return (
    <main className="min-h-[80vh] bg-gray-50 dark:bg-gray-900 transition-colors p-6 sm:p-12 flex items-center justify-center">
      <div className="max-w-7xl w-full">
        <header className="text-center mb-12">
          <UserCheck className="w-14 h-14 text-indigo-600 dark:text-indigo-400 mx-auto mb-4" />
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100">
            Select Your Level
          </h1>
          <p className="mt-3 text-lg max-w-xl mx-auto text-gray-600 dark:text-gray-400">
            Choose a difficulty based on the number of targets and image complexity.
          </p>
        </header>

        <section
          aria-label="Game level selection"
          className="grid gap-10 sm:grid-cols-2 md:grid-cols-3"
        >
          {games.map(game => (
            <GameCard
              key={game.id}
              slug={game.slug}
              title={game.name}
              imageSrc={game.imageUrl}
              difficulty={game.difficulty}
            />
          ))}
        </section>
      </div>
    </main>
  );
};

export default GameSelector;
