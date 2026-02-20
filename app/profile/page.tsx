import Link from "next/link";

export default function Profile() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-purple-800 mb-8">
        Profile Overview
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-8 flex items-center gap-8">
        <img
          src="/profile.jpg"
          alt="Profile"
          className="w-36 h-36 rounded-full object-cover border-4 border-purple-200"
        />

        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Justine Lea Pangilinan Cabangbang
          </h2>

          <p className="text-gray-600 mb-4">
            Computer Science Student passionate about technology, creativity, and self-expression. I enjoy exploring new ideas and sharing my experiences through vlogging, dancing, and fashion
          </p>

          <Link
            href="/profile/details"
            className="inline-block px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            View More Details →
          </Link>
        </div>
      </div>
    </div>
  );
}
