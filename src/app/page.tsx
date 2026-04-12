import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white p-24">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">Welcome to Our Awesome App!</h1>
        <p className="text-xl text-gray-400">Built with Gemini in Firebase Studio</p>
      </div>
    </main>
  );
}
