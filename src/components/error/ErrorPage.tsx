import { useRouteError, isRouteErrorResponse, Link } from 'react-router-dom';

const ErrorPage = () => {
  const error = useRouteError();

  let title = 'Something went wrong!';
  let message = 'An unexpected error has occurred.';

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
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
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-bold text-red-600 mb-2">{title}</h1>
      <p className="text-lg text-gray-700 mb-6">{message}</p>
      <Link to="/" className="text-blue-500 underline">
        Back to Home
      </Link>
    </div>
  );
}

export default ErrorPage;
