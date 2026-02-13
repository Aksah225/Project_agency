"use client";

export default function Newsletter() {
  return (
    <section className="py-20 px-6 bg-gray-900 text-white text-center">
      <h2 className="text-4xl font-bold mb-6">Join our Newsletter</h2>
      <p className="mb-8 text-gray-300">
        Stay updated with the latest tips and offers.
      </p>
      <form className="flex flex-col md:flex-row justify-center gap-4 max-w-xl mx-auto">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-2 rounded-lg text-black w-full md:w-auto"
        />
        <button
          type="submit"
          className="px-6 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 transition text-white font-semibold"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
}
