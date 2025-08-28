export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
      <h1 className="text-5xl font-bold mb-6">Get Paid to Clip. Viral Content for Creators.</h1>
      <p className="text-lg text-gray-600 mb-8">Artists hire clippers. Clippers earn cash. Simple, fast, and fair.</p>
      <div className="flex gap-4">
        <a href="#" className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">Hire Clippers</a>
        <a href="#" className="px-6 py-3 bg-gray-200 rounded-lg shadow hover:bg-gray-300">Start Clipping</a>
      </div>
    </section>
  );
}