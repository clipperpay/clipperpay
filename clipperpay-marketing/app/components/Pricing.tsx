export default function Pricing() {
  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-semibold mb-12">Pricing</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="p-6 border rounded-xl shadow">
          <h3 className="text-2xl font-bold mb-4">For Artists</h3>
          <p className="text-gray-600 mb-6">Pay per clip or subscribe for bundles.</p>
          <p className="text-4xl font-bold mb-4">$29<span className="text-lg font-medium">/clip</span></p>
          <a href="#" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Get Started</a>
        </div>
        <div className="p-6 border rounded-xl shadow">
          <h3 className="text-2xl font-bold mb-4">For Clippers</h3>
          <p className="text-gray-600 mb-6">Earn money for every approved clip.</p>
          <p className="text-4xl font-bold mb-4">Up to $20<span className="text-lg font-medium">/clip</span></p>
          <a href="#" className="px-6 py-3 bg-gray-200 rounded-lg hover:bg-gray-300">Start Clipping</a>
        </div>
      </div>
    </section>
  );
}