import Link from "next/link";

export default function Interests() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-purple-800 mb-8">
        My Interests
      </h1>

      <div className="grid grid-cols-2 gap-6">
        
        <Link
          href="/interests/dancing"
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-1 transition duration-300 border border-pink-100"
        >
          <h2 className="text-xl font-semibold text-purple-700 mb-2">
            Dancing
          </h2>
        </Link>

        <Link
          href="/interests/skincare"
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-1 transition duration-300 border border-pink-100"
        >
          <h2 className="text-xl font-semibold text-purple-700 mb-2">
            Skincare
          </h2>
        </Link>

        <Link
          href="/interests/grwm"
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-1 transition duration-300 border border-pink-100"
        >
          <h2 className="text-xl font-semibold text-purple-700 mb-2">
            GRWM
          </h2>
        </Link>

        <Link
          href="/interests/vlogging"
          className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-1 transition duration-300 border border-pink-100"
        >
          <h2 className="text-xl font-semibold text-purple-700 mb-2">
            Vlogging
          </h2>
        </Link>

      </div>
    </div>
  );
}
