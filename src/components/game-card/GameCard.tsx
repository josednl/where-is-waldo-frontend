import { Link } from 'react-router-dom';
type LevelCardProps = {
    imageSrc: string;
    title: string;
    slug: string;
    difficulty: string;
};

const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
        case 'low':
            return 'bg-green-500 text-white';
        case 'medium':
            return 'bg-yellow-500 text-gray-900';
        case 'hard':
            return 'bg-red-600 text-white';
        default:
            return 'bg-gray-500 text-white';
    }
};

const GameCard = ({ imageSrc, title, slug, difficulty }: LevelCardProps) => {
    const difficultyClasses = getDifficultyColor(difficulty);

    return (
        <Link to={`/game/${slug}`}
            className={`
                bg-white rounded-xl shadow-md overflow-hidden
                transition-all duration-300 ease-in-out
                transform hover:scale-[1.03] hover:shadow-lg
                flex flex-col h-full group cursor-pointer
            `}
        >
            <div className="w-full h-40 sm:h-48 overflow-hidden relative">
                <img
                    src={imageSrc}
                    alt={`${title} illustration`}
                    className="
                        w-full h-full object-cover
                        transition-transform duration-500 group-hover:scale-110
                    "
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            </div>

            <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold text-gray-900 leading-tight mb-2">
                    {title}
                </h3>
                
                <div className="flex-grow"></div>
                <span 
                    className={`
                        text-xs font-bold px-2.5 py-1 rounded-full uppercase self-start
                        ${difficultyClasses} shadow-sm
                    `}
                >
                    {difficulty}
                </span>
            </div>
        </Link>
    );
};

export default GameCard;
