
import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="text-center max-w-lg">

        <h1 className="text-9xl font-extrabold text-blue-600">
          404
        </h1>

        <h2 className="text-3xl font-bold text-gray-800 mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-4 leading-7">
          Oops! The page you are looking for might have been
          removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="flex justify-center gap-4 mt-8">
          <Link
            to="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
          >
            Go Back
          </button>
        </div>

        <p className="text-sm text-gray-400 mt-10">
          Error Code: 404 | Page Not Found
        </p>

      </div>
    </div>
  );
};

export default NotFound;
