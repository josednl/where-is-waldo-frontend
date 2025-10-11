import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom';

const ErrorPage = () => {
  const error = useRouteError();

  let title = 'Something went wrong!';
  let message = 'An unexpected error has occurred.';

  if (isRouteErrorResponse(error)) {
    if (error.status === 400) {
      title = 'Bad Request';
      message = 'Invalid game slug.';
    } else if (error.status === 404) {
      title = 'Page Not Found';
      message = 'The page you are looking for does not exist.';
    } else if (error.status === 500) {
      title = 'Internal Server Error';
      message = 'An unexpected error occurred on the server.';
    } else {
      title = `Error ${error.status}`;
      message = error.statusText || 'Unknown error occurred.';
    }
  }

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-12 bg-white dark:bg-gray-900 transition-colors">
      <h1 className="text-5xl font-extrabold text-red-600 dark:text-red-400 mb-4">{title}</h1>
      <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-md">{message}</p>
      <Link
        to="/"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition"
        aria-label="Go back to Home page"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;
