type Props = {
  onStart: () => void;
  title: string;
};

const StartScreen = ({ onStart, title }: Props) => {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white px-4 text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold mb-8 drop-shadow-lg">
        {title}
      </h1>
      <button
        onClick={onStart}
        className="text-xl sm:text-2xl px-8 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 rounded-lg shadow-lg transition-transform duration-150 focus:outline-none focus:ring-4 focus:ring-blue-400 focus:ring-opacity-75"
        aria-label="Start the game"
      >
        Start
      </button>
      <p className="mt-6 text-sm text-gray-300 max-w-xs sm:max-w-md">
        The timer will start when you click the Start button.
      </p>
    </div>
  );
};

export default StartScreen;
