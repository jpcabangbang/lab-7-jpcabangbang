import Link from "next/link";

export default function GRWM() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-purple-800 mb-6">
        GRWM (Get Ready With Me)
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="text-gray-700 mb-4">
          I enjoy creating or watching GRWM content as it combines creativity,
          storytelling, and daily routines.
          Also, it allows me to explore and know others' personal style and connect with them who have similar interests in fashion and lifestyle.
          I also make it my pinterest board sometimes to help me coordinate my outfits, organize my table, and more kaartehan things in life!
        </p>

        <Link
          href="/interests"
          className="text-purple-600 hover:underline"
        >
          ← Back to Interests
        </Link>
      </div>
    </div>
  );
}
