import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center px-6">
      <h1 className="text-9xl font-extrabold text-gray-800 tracking-widest">404</h1>
      <p className="mt-4 text-2xl font-semibold text-gray-700">
        Oops! This page doesn’t exist.
      </p>
      <p className="mt-2 text-gray-500">
        The page you’re looking for might have been removed or is temporarily unavailable.
      </p>
      
      <Link
        to="/home"
        className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white font-medium shadow hover:bg-blue-700 transition"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
