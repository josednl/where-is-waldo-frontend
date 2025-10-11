import { useLoaderData, useNavigation } from 'react-router-dom';
import BoardList from 'components/leaderboards/BoardList';
import LoadingSpinner from 'components/common/LoadingSpinner';

const Leaderboard = () => {
  const leaderboards = useLoaderData();
  const navigation = useNavigation();

  if (navigation.state === 'loading') {
    return  <LoadingSpinner message='Loading leaderboards...' />;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-900 dark:text-gray-100">
        Leaderboards
      </h1>
      <BoardList data={leaderboards} />
    </div>
  );
};

export default Leaderboard;
