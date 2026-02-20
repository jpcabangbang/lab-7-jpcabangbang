import Link from "next/link";

export default function Dancing() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-purple-800 mb-6">
        Dancing
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <p className="text-gray-700 mb-4">
          I've been dancing since I was 3 years old, and it has been a significant part of my life ever since.
          Beyond being a fun activity, dancing allows me to express emotions and creativity through movement. It builds confidence and discipline, and I love how it brings people together. Whether it's hip-hop, contemporary, or any other style, dancing is a way for me to connect with music and express myself in a unique way.
          Back in the day, I used to dance in front of the mirror and record myself dancing, and I would watch those videos over and over again. I also used to dance with my friends and family, and we would have so much fun together. Dancing has always been a source of joy and self-expression for me, and I hope to continue dancing for many years to come.
          Through high school, senior high school, and currently now in college, I have been part of various dance groups and teams, which has allowed me to perform in different events and competitions. Dancing has not only been a hobby but also a way for me to build friendships and create lasting memories. It's a passion that I hold dear, and I look forward to exploring more styles and opportunities in the world of dance.
          My love for dancing has also inspired me to share my passion with others, whether it's through teaching dance classes or creating dance content on social media. I believe that dancing is a powerful form of self-expression and can bring joy to both the dancer and the audience. It's a way for me to connect with others and share my love for movement and music. Dancing is not just an interest for me; it's a significant part of who I am and how I express myself in the world.    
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
