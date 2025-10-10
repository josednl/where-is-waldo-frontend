import { Link } from 'react-router-dom';
import { Feather, Zap, Flame } from 'lucide-react';

type LevelCardProps = {
  imageSrc: string;
  title: string;
  slug: string;
  difficulty: string;
};

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty.toLowerCase()) {
    case 'easy':
      return 'bg-green-600 text-white dark:bg-green-500';
    case 'medium':
      return 'bg-yellow-400 text-gray-900 dark:bg-yellow-500 dark:text-gray-900';
    case 'hard':
      return 'bg-red-600 text-white dark:bg-red-500';
    default:
      return 'bg-gray-500 text-white dark:bg-gray-600';
  }
};

const getDifficultyIcon = (difficulty: string) => {
  switch (difficulty.toLowerCase()) {
    case 'easy':
      return (
        <Feather className="inline mr-1 w-4 h-4 stroke-current text-white dark:text-green-200" />
      );
    case 'medium':
      return (
        <Zap className="inline mr-1 w-4 h-4 stroke-current text-yellow-700 dark:text-yellow-300" />
      );
    case 'hard':
      return (
        <Flame className="inline mr-1 w-4 h-4 stroke-current text-red-400 dark:text-red-300" />
      );
    default:
      return null;
  }
};

const GameCard = ({ imageSrc, title, slug, difficulty }: LevelCardProps) => {
  const difficultyClasses = getDifficultyColor(difficulty);
  const difficultyIcon = getDifficultyIcon(difficulty);

  return (
    <Link
      to={`/game/${slug}`}
      className="
        group rounded-2xl overflow-hidden shadow-md bg-white dark:bg-gray-900
        border border-gray-200 dark:border-gray-700
        transform transition-transform duration-300 ease-in-out
        hover:scale-105 hover:shadow-lg
        focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900
        flex flex-col h-full
      "
      aria-label={`Start game level ${title} with difficulty ${difficulty}`}
      tabIndex={0}
    >
      <div className="relative w-full h-52 sm:h-60 overflow-hidden rounded-t-2xl">
        <img
          src={imageSrc}
          alt={`${title} illustration`}
          loading="lazy"
          className="
            w-full h-full object-cover transition-transform duration-500
            group-hover:scale-110 group-focus:scale-110
          "
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none rounded-t-2xl" />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 leading-snug mb-4 line-clamp-2">
          {title}
        </h3>

        <div className="flex-grow" />

        <span
          className={`
            inline-flex items-center px-4 py-1 rounded-full text-sm font-semibold uppercase tracking-wide shadow-md
            ${difficultyClasses}
          `}
        >
          {difficultyIcon}
          {difficulty}
        </span>
      </div>
    </Link>
  );
};

export default GameCard;
