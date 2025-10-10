import React from "react";

type LeaderboardEntry = {
  playerName: string;
  time: number;
  createdAt: string;
};

type GameLeaderboard = {
  gameId: string;
  gameSlug: string;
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

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const BoardList = ({ data }: Props) => {
  return (
    <div className="w-full overflow-x-auto space-y-10">
      {data.map((game) => (
        <section
          key={game.gameId}
          id={game.gameSlug}
          className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 border border-gray-200 dark:border-gray-700"
          aria-labelledby={`${game.gameSlug}-title`}
        >
          <header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2
                id={`${game.gameSlug}-title`}
                className="text-2xl font-semibold text-gray-900 dark:text-gray-100"
              >
                {game.gameName}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Difficulty:{" "}
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  {game.difficulty}
                </span>
              </p>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-4 sm:mt-0">
              {game.leaderboards.length}{" "}
              {game.leaderboards.length === 1 ? "record" : "records"}
            </p>
          </header>

          <div className="overflow-x-auto rounded-md border border-gray-300 dark:border-gray-600">
            <table className="min-w-full table-auto text-left text-gray-700 dark:text-gray-200">
              <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                <tr>
                  <th className="py-3 px-5 border-b border-gray-300 dark:border-gray-600 w-12">
                    #
                  </th>
                  <th className="py-3 px-5 border-b border-gray-300 dark:border-gray-600">
                    Player
                  </th>
                  <th className="py-3 px-5 border-b border-gray-300 dark:border-gray-600 w-24">
                    Time
                  </th>
                  <th className="py-3 px-5 border-b border-gray-300 dark:border-gray-600 w-40">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {game.leaderboards.length > 0 ? (
                  game.leaderboards.map((entry, index) => (
                    <tr
                      key={index}
                      className="hover:bg-indigo-50 dark:hover:bg-indigo-900 transition-colors"
                    >
                      <td className="py-3 px-5 border-b border-gray-200 dark:border-gray-700 font-medium">
                        {index + 1}
                      </td>
                      <td className="py-3 px-5 border-b border-gray-200 dark:border-gray-700">
                        {entry.playerName}
                      </td>
                      <td className="py-3 px-5 border-b border-gray-200 dark:border-gray-700 font-mono">
                        {formatTime(entry.time)}
                      </td>
                      <td className="py-3 px-5 border-b border-gray-200 dark:border-gray-700">
                        {formatDate(entry.createdAt)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-8 text-center italic text-gray-400 dark:text-gray-500"
                    >
                      No records for this game yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
};

export default BoardList;
