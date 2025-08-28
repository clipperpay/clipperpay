export default function Features() {
  return (
    <section className="py-20 bg-gray-50 text-center">
      <h2 className="text-3xl font-semibold mb-12">How It Works</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="text-xl font-bold mb-2">1. Upload</h3>
          <p className="text-gray-600">Artists upload long-form content they need clipped.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="text-xl font-bold mb-2">2. Clip</h3>
          <p className="text-gray-600">Clippers turn content into viral-ready shorts.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow">
          <h3 className="text-xl font-bold mb-2">3. Get Paid</h3>
          <p className="text-gray-600">Artists approve clips, clippers get paid instantly.</p>
        </div>
      </div>
    </section>
  );
}