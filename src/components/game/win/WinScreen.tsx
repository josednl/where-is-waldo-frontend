import { useState } from "react";
import { CheckCircle, Trophy, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
  time: number;
  onSubmit: (name: string) => void;
};

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
};

const WinScreen = ({ time, onSubmit }: Props) => {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() === "") return;
    onSubmit(name.trim());
  };

  return (
    <div className="fixed inset-0 bg-black/70 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-2xl w-[90%] max-w-md text-center animate-fade-in">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
          Congratulations!
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
          You've found all the characters!
        </p>
        <div className="flex items-center justify-center gap-2 text-indigo-600 dark:text-indigo-400 text-xl font-semibold mb-6">
          <Trophy className="w-6 h-6" />
          <span>Time: {formatTime(time)}</span>
        </div>

        <form onSubmit={handleSubmit} className="mb-4">
          <label className="block text-left mb-2 text-sm font-medium text-gray-800 dark:text-gray-200">
            Enter your name to save your score:
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white mb-4"
            placeholder="Your name"
            required
          />
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md transition duration-200"
          >
            Save Time
          </button>
        </form>

        <Link
          to="/games"
          className="inline-flex items-center justify-center text-sm text-indigo-600 dark:text-indigo-400 hover:underline mt-4"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Levels
        </Link>
      </div>
    </div>
  );
};

export default WinScreen;
