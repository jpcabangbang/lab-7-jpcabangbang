import Link from "next/link";

export default function Details() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-purple-800 mb-6">
        Additional Profile Details
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="text-3xl font-bold text-gray-700 mb-4">
          WHO IS SHEEEE??
        </p>

        <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
          <li>Name: Justine Lea Pangilinan Cabangbang</li>
          <li>Nickname: Lea or Tintin</li>
          <li>Gender: Female</li>
          <li>Birthdate: August 9, 2005</li>
          <li>Age: 20</li>
          <li>Address: Malinta, Valenzuela City</li>
          <li>Course: BS Computer Science</li>
          <li>University: University of the Philippines - Manila Campus</li>
        </ul>

        <Link
          href="/profile"
          className="inline-block px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
        >
          ← Back to Profile
        </Link>
      </div>
    </div>
  );
}
