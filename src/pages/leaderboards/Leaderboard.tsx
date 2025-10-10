import { useLoaderData } from "react-router-dom";
import BoardList from "components/leaderboards/BoardList";

const Leaderboard = () => {
  const leaderboards = useLoaderData();

  return (
    <div className="max-w-5xl mx-auto px-4">
      <h1 className="text-3xl font-bold mt-6 mb-4">Leaderboards</h1>
      <BoardList data={leaderboards} />
    </div>
  );
};

export default Leaderboard;
