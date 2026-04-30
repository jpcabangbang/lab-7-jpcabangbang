export default function Home() {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow-2xl p-16 bg-white/60 backdrop-blur-xl border border-pink-200">

      <h1 className="text-6xl font-extrabold text-rose-600 mb-6">
        Justine Salonga ✨
      </h1>

      <p className="text-lg text-gray-600 mb-8">
        Creative • Disciplined • Passionate
      </p>

      <div className="mt-10 grid grid-cols-3 gap-6">

        <div className="bg-pink-100 rounded-2xl p-6 shadow-md">
          <h3 className="font-bold text-rose-600 mb-2">🌸 Dream Big</h3>
          <p className="text-sm text-gray-600">
            Always striving to improve and grow.
          </p>
        </div>

        <div className="bg-pink-100 rounded-2xl p-6 shadow-md">
          <h3 className="font-bold text-rose-600 mb-2">💻 Build Smart</h3>
          <p className="text-sm text-gray-600">
            Creating with purpose and precision.
          </p>
        </div>

        <div className="bg-pink-100 rounded-2xl p-6 shadow-md">
          <h3 className="font-bold text-rose-600 mb-2">💖 Stay Soft</h3>
          <p className="text-sm text-gray-600">
            Balancing ambition with grace.
          </p>
        </div>

      </div>

    </div>
  );
}
