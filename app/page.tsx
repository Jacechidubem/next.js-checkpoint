import Image from "next/image";

export default function Home() {
  return (
    <section className="text-center">
      <Image
        src="/profile.jpg"
        alt="Profile"
        width={150}
        height={150}
        className="rounded-full mx-auto mb-4"
      />
      <h1 className="text-4xl font-bold">Hello, I'm Jace Enyinnia 👋</h1>
      <p className="mt-4 text-lg text-gray-600">
        A passionate Web Developer skilled in React, Next.js, and Tailwind CSS.
      </p>
    </section>
  );
}
