import { Suspense } from 'react';
import Navbar from 'components/navbar/Navbar.tsx';
import { Outlet, useNavigation } from 'react-router-dom';
import Footer from 'components/footer/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LoadingSpinner from 'components/common/LoadingSpinner';

function App() {
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />
      <main className="flex-grow pt-14 sm:pt-20">
        {isLoading ? (
          <LoadingSpinner message="Loading..." />
        ) : (
          <Suspense fallback={<LoadingSpinner message="Loading..." />}>
            <Outlet />
          </Suspense>
        )}
      </main>
      <Footer />
      <ToastContainer />
    </div>
  );
}

export default App;
