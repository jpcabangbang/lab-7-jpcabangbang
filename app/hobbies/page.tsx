export default function Hobbies() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-purple-700 mb-6">
        My Hobbies
      </h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="font-semibold text-purple-600 mb-2">Studying</h2>
          <p className="text-gray-600">Learning new skills and expanding knowledge.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="font-semibold text-purple-600 mb-2">Journaling</h2>
          <p className="text-gray-600">Writing down thoughts, feelings, and experiences to reflect and grow.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="font-semibold text-purple-600 mb-2">Dancing</h2>
          <p className="text-gray-600">Expressing myself creatively through movement and rhythm.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="font-semibold text-purple-600 mb-2">Cleaning</h2>
          <p className="text-gray-600">Organizing and maintaining my living space for a peaceful environment.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="font-semibold text-purple-600 mb-2">Watching series</h2>
          <p className="text-gray-600">Enjoying and relaxing with my favorite shows and series.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="font-semibold text-purple-600 mb-2">Playing</h2>
          <p className="text-gray-600">Playing mini games and engaging in fun and cute mobile games.</p>
        </div>
      </div>
    </div>
  );
}
