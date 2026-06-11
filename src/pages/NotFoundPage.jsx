import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-[#FFF2DF] to-[#ffE0B2]">
      
      {/* Error Code */}
      <h1 className="text-[110px] font-extrabold text-[#3E2522] drop-shadow-md">
        404
      </h1>

      {/* Message */}
      <h2 className="text-3xl font-bold text-[#8C6E63] mb-3">
        Oops! Page Not Found
      </h2>

      <p className="text-[#D3A376] max-w-md mb-8">
        The page you’re looking for doesn’t exist or may have been moved.
        Don’t worry — let’s get you back on track.
      </p>

      {/* Action */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-[#3E2522] hover:bg-[#8C6E63] text-[#FFF2DF] px-8 py-3 rounded-full text-lg font-medium shadow-lg transition-all duration-300 hover:scale-105"
      >
        Go Back Home
      </Link>
    </div>
  );
}