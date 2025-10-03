type Props = {
  onStart: () => void;
  title: string;
};

const StartScreen = ({ onStart, title }: Props) => {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-900 text-white">
      <h1 className="text-4xl mb-6">{title}</h1>
      <button
        onClick={onStart}
        className="text-xl px-6 py-2 cursor-pointer bg-blue-600 hover:bg-blue-700 rounded transition"
      >
        Start
      </button>
    </div>
  );
};

export default StartScreen;
