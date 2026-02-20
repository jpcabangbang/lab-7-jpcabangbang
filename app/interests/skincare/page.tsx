import Link from "next/link";

export default function Skincare() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-purple-800 mb-6">
        Skincare
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="text-gray-700 mb-4">
          Skincare is a form of self-care. I enjoy researching products and
          maintaining a consistent routine.
          I had severe acne growing up, so skincare has become a way for me to take care of myself and boost my confidence. It also allows me to experiment with different products and find what works best for my skin type.
          If you know me, I REALLY LOVE skincare. I have a lot of products and I am always on the lookout for new ones to try! I also enjoy sharing my skincare routine and tips with others who are interested in taking care of their skin. Skincare is not just about looking good, but also about feeling good in your own skin and taking care of yourself. It's a way for me to practice self-love and prioritize my well-being.
          Also, I am a fan of routines so having a skincare routine is something that I really enjoy. It gives me a sense of structure and helps me start and end my day on a positive note. I also find it relaxing and therapeutic to take care of my skin, and it has become a form of self-care that I look forward to every day.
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
