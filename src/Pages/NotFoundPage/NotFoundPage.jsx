import { Link } from "react-router";
const NotFoundPage = () => {
    return (
        <div className="h-screen flex flex-col justify-center items-center">
      <h1 className="text-6xl font-bold text-red-500">
        404
      </h1>

      <p className="text-2xl mt-3">
        Page Not Found
      </p>

      <Link to="/">
        <button className="mt-5 px-5 py-2 bg-blue-500 text-white rounded-lg">
          Go Home
        </button>
      </Link>
    </div>
    );
};

export default NotFoundPage;