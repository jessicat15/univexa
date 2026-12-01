import { Link } from "react-router";

function Home() {
  return (
    <div className="min-h-screen bg-brand-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
        <h1 className="text-4xl font-bold text-brand-800">Univexa</h1>
        <p className="mt-2 text-slate-600">
          One campus platform for students, colleges and admins.
        </p>
        <div className="mt-6 flex gap-3 justify-center">
          <Link
            to="/login"
            className="px-5 py-2 bg-accent-500 text-white rounded-lg hover:bg-accent-600"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-5 py-2 border border-brand-800 text-brand-800 rounded-lg hover:bg-brand-50"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;