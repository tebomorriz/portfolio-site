export default function App() {
  const projects = [
    {
      title: "Brand Identity Design",
      category: "Graphic Design",
      description:
        "Modern visual identities, logo systems, and brand guidelines crafted for businesses.",
    },
    {
      title: "Web Design Projects",
      category: "UI / UX",
      description:
        "Responsive website interfaces designed to be clean and conversion-focused.",
    },
    {
      title: "Marketing Creatives",
      category: "Social Media",
      description:
        "Posters, flyers, and campaigns designed for impact and engagement.",
    },
  ];

  const services = [
    "Graphic Design",
    "Website Design",
    "Branding",
    "Social Media Content",
    "Creative Consultation",
    "Training & Lecturing",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 border-b bg-white/80 backdrop-blur">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <div>
            <h1 className="font-bold text-lg">Morris Omondi</h1>
            <p className="text-sm text-gray-500">Designer • Lecturer</p>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
            I design bold visuals and digital experiences.
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Helping brands communicate clearly through design, branding, and
            modern web interfaces.
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href="#work"
              className="bg-black text-white px-6 py-3 rounded-xl"
            >
              View Work
            </a>
            <a href="#about" className="border px-6 py-3 rounded-xl">
              About Me
            </a>
          </div>
        </div>

        <div className="bg-gray-200 h-[400px] rounded-3xl"></div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-10">Services</h3>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service} className="border p-6 rounded-2xl shadow-sm">
              <h4 className="font-semibold text-lg">{service}</h4>
              <p className="text-gray-600 mt-2 text-sm">
                Professional solutions tailored to your needs.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="work" className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-10">My Work</h3>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.title} className="bg-white rounded-2xl shadow">
                <div className="h-40 bg-gray-300 rounded-t-2xl"></div>
                <div className="p-6">
                  <p className="text-sm text-gray-500">{project.category}</p>
                  <h4 className="font-semibold text-xl mt-2">
                    {project.title}
                  </h4>
                  <p className="text-gray-600 text-sm mt-2">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-10"
      >
        <div className="bg-black text-white p-10 rounded-3xl">
          <h3 className="text-3xl font-bold">About Me</h3>
          <p className="mt-4 text-gray-300">
            I build visual solutions that communicate clearly and inspire
            confidence. My work spans graphic design, branding, and digital
            experiences.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-semibold">My Approach</h4>
          <p className="text-gray-600 mt-2">
            Every project starts with understanding the message and audience.
          </p>

          <h4 className="text-xl font-semibold mt-6">Why Work With Me</h4>
          <p className="text-gray-600 mt-2">
            I combine creativity with structure to deliver impactful results.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-black text-white py-20 text-center">
        <h3 className="text-3xl font-bold">Let’s work together</h3>
        <p className="mt-4 text-gray-300">
          Ready to bring your ideas to life? Let’s connect.
        </p>

        <div className="mt-6">
          <a href="#" className="bg-white text-black px-6 py-3 rounded-xl">
            Contact Me
          </a>
        </div>
      </section>
    </div>
  );
}
