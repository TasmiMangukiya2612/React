import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="text-center py-16">
      <div className="max-w-4xl mx-auto">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="React project illustration"
          className="mx-auto rounded-2xl shadow-lg mb-8"
        />
        <h1 className="text-4xl font-bold text-gray-900">
          Welcome to My Simple React Website 🚀
        </h1>
        <p className="mt-4 text-gray-600">
          Explore React Router basics with clean and modern design.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link
            to="/about"
            className="px-6 py-3 bg-orange-700 text-white rounded-lg hover:bg-orange-800"
          >
            Learn More
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
