import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 font-medium hover:text-blue-500 ${
      isActive ? 'text-blue-600 underline' : 'text-gray-700'
    }`;

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
      <h1 className="text-xl font-bold text-gray-800">Where's Waldo Game</h1>
      <div className="flex space-x-4">
        <NavLink to="/" className={linkClasses}>
          Home
        </NavLink>
        <NavLink to="/games" className={linkClasses}>
          Games
        </NavLink>
        <NavLink to="/leaderboards" className={linkClasses}>
          Leaderboard
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
