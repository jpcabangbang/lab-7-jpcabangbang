import Link from "next/link";

export default function Vlogging() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-purple-800 mb-6">
        Vlogging
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="text-gray-700 mb-4">
          Vlogging allows me to capture meaningful experiences and present them
          creatively through video storytelling. I don't post vlogs actually, but I enjoy making them whenever I have something interesting to share or when I want to document special moments in my life. It's a fun way for me to express myself and connect with others who share similar interests. Whether it's a day in my life, a travel adventure, or a creative moments, vlogging gives me the opportunity to share my perspective and experiences with others in an engaging and visual way.
          I want to take vlogging and content creating seriously soon, and I hope to create content that inspires and entertains others. Vlogging is not just a hobby for me, it's a way for me to connect with others and share my story in a creative and meaningful way. I look forward to exploring more opportunities in the world of vlogging and content creation as I continue to grow and develop my skills in this area.
          (The DJI and Insta360 cameras are on my wishlist for vlogging and content creation, so hopefully I can get them soon to help me create better content!)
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
