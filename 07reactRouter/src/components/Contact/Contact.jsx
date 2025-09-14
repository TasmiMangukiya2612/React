export default function Contact() {
  return (
    <section className="max-w-screen-md mx-auto px-6 py-16 text-center">
      <img
        src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29udGFjdCUyMHVzfGVufDB8fDB8fHww"
        alt="Contact illustration"
        className="w-full rounded-2xl shadow-md mb-8"
      />
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Us</h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-orange-500"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-orange-500"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-orange-500"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-orange-700 text-white py-3 rounded-lg hover:bg-orange-800"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
