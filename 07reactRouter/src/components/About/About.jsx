export default function About() {
  return (
    <section className="max-w-screen-xl mx-auto px-6 py-16">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <img
          src="https://media.istockphoto.com/id/2210688897/photo/ux-ui-design-web-and-application-user-design-concepts-web-design-application-design-user.webp?a=1&b=1&s=612x612&w=0&k=20&c=3vTDBUL24n5mH1Hpu3kf9uVqjItR6a2lboOWV_VFQlE="
          alt="Team working"
          className="w-full h-64 object-cover rounded-2xl shadow-lg mb-8"
        />
        <h1 className="text-4xl font-bold text-gray-900">
          About <span className="text-orange-700">Us</span>
        </h1>
        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
          We are passionate about building modern web applications and
          empowering developers to create beautiful user experiences using{" "}
          <span className="font-semibold">React, Node.js, and MongoDB</span>.
        </p>
      </div>

      {/* Two Column Section */}
      <div className="flex flex-col lg:flex-row items-center gap-10 mb-16">
        <img
          src="https://plus.unsplash.com/premium_photo-1678566153919-86c4ba4216f1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2Vic2l0ZSUyMGRldmVsb3BtZW50fGVufDB8fDB8fHww"
          alt="Coding workspace"
          className="w-full lg:w-1/2 rounded-2xl shadow-md"
        />
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Who We Are
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We’re a team of learners and builders who love creating projects
            that combine creativity and technology. This website is a simple
            demonstration of React Router, designed to help beginners understand
            navigation and dynamic pages.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our vision is to grow into skilled developers and contribute to
            impactful projects in the tech industry.
          </p>
        </div>
      </div>

      {/* Values / Features Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="Innovation"
            className="w-full h-40 object-cover rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Innovation
          </h3>
          <p className="text-gray-600">
            We focus on modern technologies and creative problem solving.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692"
            alt="Collaboration"
            className="w-full h-40 object-cover rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Collaboration
          </h3>
          <p className="text-gray-600">
            We believe teamwork leads to stronger, more creative solutions.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <img
            src="https://images.unsplash.com/photo-1521790797524-b2497295b8a0"
            alt="Growth"
            className="w-full h-40 object-cover rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Growth</h3>
          <p className="text-gray-600">
            Continuous learning and improvement is at the heart of what we do.
          </p>
        </div>
      </div>
    </section>
  );
}
