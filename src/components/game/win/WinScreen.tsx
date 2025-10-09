import { useState } from "react";

type Props = {
  time: number;
  onSubmit: (name: string) => void;
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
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
    <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded shadow-lg w-[90%] max-w-md text-center">
        <h2 className="text-2xl font bold mb-4">Congratulations!</h2>
        <p className="text-lg mb-4">You have found all the characters.</p>
        <p className="text-xl font-semibold mb-6">Time: {formatTime(time)}</p>

        <form onSubmit={handleSubmit}>
          <label className="block mb-2 text-sm font-medium text-left">
            Enter your name to save your time on the leaderboard:
          </label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border rounded mb-4" placeholder="Your name" required />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
            Save time
          </button>
        </form>
        
      </div>
    </div>
  );
};

export default WinScreen;
