import React from "react";

type LeaderboardEntry = {
  playerName: string;
  time: number;
  createdAt: string;
};

type GameLeaderboard = {
  gameId: string;
  gameName: string;
  difficulty: string;
  leaderboards: LeaderboardEntry[];
};

type Props = {
  data: GameLeaderboard[];
};

const formatTime = (ms: number): string => {
  const minutes = Math.floor(ms / 60);
  const remainingSeconds = ms % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

const BoardList = ({ data }: Props) => {
  console.log(data);
  return (
    <div className="w-full overflow-x-auto space-y-8">
      {data.map((game) => (
        <div
          key={game.gameId}
          className="bg-white shadow-md rounded-lg p-6 border border-gray-200"
        >
          <div className="flex items-center mb-4">
            <div>
              <h2 className="text-xl font-semibold">{game.gameName}</h2>
              <p className="text-sm text-gray-500">Difficulty: {game.difficulty}</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-md">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="py-2 px-4 border-b text-left">#</th>
                  <th className="py-2 px-4 border-b text-left">Player</th>
                  <th className="py-2 px-4 border-b text-left">Time</th>
                  <th className="py-2 px-4 border-b text-left">Date</th>
                </tr>
              </thead>
              <tbody>
                {game.leaderboards.length > 0 ? (
                  game.leaderboards.map((entry, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="py-2 px-4 border-b">{index + 1}</td>
                      <td className="py-2 px-4 border-b">{entry.playerName}</td>
                      <td className="py-2 px-4 border-b font-mono">
                        {formatTime(entry.time)}
                      </td>
                      <td className="py-2 px-4 border-b">
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="text-center text-gray-400 py-4 italic"
                    >
                      No records for this game.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BoardList;
