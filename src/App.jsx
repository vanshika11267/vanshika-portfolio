
import { useState } from 'react'
import { motion } from 'framer-motion'

const skills = [
  { name: 'Java', category: 'Programming' },
  { name: 'JavaScript', category: 'Programming' },
  { name: 'HTML', category: 'Frontend' },
  { name: 'CSS', category: 'Frontend' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'Salesforce', category: 'Platform' },
]

const projects = [
  {
    title: 'StudentHub',
    subtitle: 'Student Management Dashboard',
    description:
      'A student dashboard application designed to manage courses, assignments, attendance, timetable and academic activities in one place.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/vanshika11267',
    number: '01',
  },
  {
    title: 'Calculator',
    subtitle: 'Interactive Web Calculator',
    description:
      'A responsive calculator with dark and light themes, calculation history and mathematical expression support.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Math.js'],
    github: 'https://github.com/vanshika11267/calculator',
    number: '02',
  },
]

const certifications = [
  {
    title: 'AI Foundation Associate',
    provider: 'Oracle',
    number: '01',
  },
  {
    title: 'Data Science Professional',
    provider: 'Oracle',
    number: '02',
  },
  {
    title: 'Generative AI Professional',
    provider: 'Oracle',
    number: '03',
  },
]

const emailAddress = 'guptabrinda661@gmail.com'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = encodeURIComponent(
      `Portfolio Contact - ${formData.name}`
    )

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )

    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`
  }

  return (
    <main className="min-h-screen overflow-hidden bg-light text-dark">

      {/* NAVBAR */}
      <nav className="fixed top-0 z-50 w-full border-b border-blue-100 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-2xl font-extrabold text-primary">
            Vanshika.
          </a>

          <div className="hidden items-center gap-8 font-medium md:flex">
            <a href="#home" className="transition hover:text-primary">Home</a>
            <a href="#about" className="transition hover:text-primary">About</a>
            <a href="#skills" className="transition hover:text-primary">Skills</a>
            <a href="#projects" className="transition hover:text-primary">Projects</a>
            <a href="#certifications" className="transition hover:text-primary">Certifications</a>
            <a href="#contact" className="transition hover:text-primary">Contact</a>
          </div>

          <a href="#contact" className="rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700">
            Hire Me
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="flex min-h-screen items-center px-6 pb-16 pt-28">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-6 inline-block rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-semibold tracking-wider text-primary">
              WELCOME TO MY PORTFOLIO
            </p>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              Hi, I'm
              <span className="block text-primary">Vanshika Raj</span>
            </h1>

            <h2 className="mt-6 text-2xl font-bold text-slate-600">
              Aspiring Software Developer
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
              I'm a third-year Computer Science Engineering student
              passionate about web development, programming and building
              meaningful digital experiences.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#projects" className="rounded-full bg-primary px-8 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700">
                Explore My Work →
              </a>

              <a href="#contact" className="rounded-full border-2 border-primary px-8 py-4 font-semibold text-primary transition hover:bg-primary hover:text-white">
                Contact Me
              </a>
            </div>

            <div className="mt-10 flex gap-6 font-semibold text-slate-500">
              <a href="https://github.com/vanshika11267" target="_blank" rel="noreferrer" className="hover:text-primary">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/vanshika-raj-4167ba344" target="_blank" rel="noreferrer" className="hover:text-primary">
                LinkedIn ↗
              </a>
              <a href={`mailto:${emailAddress}`} className="hover:text-primary">
                Email ↗
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <div className="relative flex h-72 w-72 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400 shadow-2xl shadow-blue-200 md:h-96 md:w-96">
              <div className="absolute inset-5 rounded-full border-2 border-dashed border-primary/40" />
              <div className="text-center">
                <h2 className="text-8xl font-extrabold text-primary">VR</h2>
                <p className="mt-3 text-sm font-bold tracking-[0.3em] text-slate-700">DEVELOPER</p>
              </div>
              <div className="absolute -right-4 top-12 rounded-2xl bg-white px-5 py-3 shadow-xl">
                <p className="font-bold text-primary">React.js</p>
              </div>
              <div className="absolute -bottom-3 -left-5 rounded-2xl bg-white px-5 py-3 shadow-xl">
                <p className="font-bold text-primary">Java</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-3 font-semibold tracking-widest text-primary">GET TO KNOW ME</p>
            <h2 className="text-4xl font-extrabold md:text-5xl">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-primary" />
          </div>

          <div className="grid items-center gap-12 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-3xl bg-blue-50 p-10"
            >
              <h3 className="mb-6 text-3xl font-bold">
                I'm a <span className="text-primary">Developer</span>
              </h3>
              <p className="mb-5 leading-8 text-slate-600">
                I am Vanshika Raj, a third-year B.Tech Computer Science
                Engineering student at Technocrats Institute of Technology,
                Bhopal.
              </p>
              <p className="mb-5 leading-8 text-slate-600">
                I enjoy learning new technologies, developing web applications
                and solving programming problems. I am continuously improving
                my technical skills through practical projects and learning.
              </p>
              <p className="leading-8 text-slate-600">
                My goal is to grow as a software developer and contribute to
                building useful and impactful technology.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-5"
            >
              <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-lg shadow-blue-100/50">
                <h3 className="text-4xl font-extrabold text-primary">8.29</h3>
                <p className="mt-3 font-semibold text-slate-600">CGPA</p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-lg shadow-blue-100/50">
                <h3 className="text-4xl font-extrabold text-primary">03</h3>
                <p className="mt-3 font-semibold text-slate-600">Oracle Certifications</p>
              </div>
              <div className="col-span-2 rounded-2xl border border-blue-100 bg-white p-7 shadow-lg shadow-blue-100/50">
                <h3 className="text-xl font-bold text-primary">Education</h3>
                <p className="mt-3 font-semibold text-slate-700">B.Tech – Computer Science Engineering</p>
                <p className="mt-2 text-slate-500">Technocrats Institute of Technology, Bhopal</p>
                <p className="mt-2 text-sm text-slate-400">Third Year</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-3 font-semibold tracking-widest text-primary">MY TECHNICAL EXPERTISE</p>
            <h2 className="text-4xl font-extrabold md:text-5xl">
              My <span className="text-primary">Skills</span>
            </h2>
            <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-primary" />
            <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-500">
              Technologies and tools I am learning and practicing to build
              modern applications and strengthen my development skills.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="rounded-2xl border border-blue-100 bg-white p-7 shadow-lg shadow-blue-100/40"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl font-extrabold text-primary">
                  {skill.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-slate-800">{skill.name}</h3>
                <p className="mt-2 text-sm font-semibold text-primary">{skill.category}</p>
                <p className="mt-4 text-sm text-slate-500">Learning & Practicing</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-3 font-semibold tracking-widest text-primary">
              WHAT I HAVE BUILT
            </p>
            <h2 className="text-4xl font-extrabold md:text-5xl">
              My <span className="text-primary">Projects</span>
            </h2>
            <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-primary" />
            <p className="mx-auto mt-6 max-w-2xl text-slate-500">
              A selection of projects where I apply my technical knowledge
              and practice building real-world applications.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="overflow-hidden rounded-3xl border border-blue-100 bg-slate-50 shadow-lg shadow-blue-100/40"
              >
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300">
                  <span className="text-7xl font-extrabold text-primary">
                    {project.number}
                  </span>
                </div>

                <div className="p-8">
                  <p className="mb-2 text-sm font-semibold text-primary">
                    {project.subtitle}
                  </p>

                  <h3 className="text-3xl font-extrabold text-slate-800">
                    {project.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-500">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-blue-100 px-3 py-1.5 text-xs font-semibold text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                  >
                    View on GitHub ↗
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-3 font-semibold tracking-widest text-primary">
              MY ACHIEVEMENTS
            </p>
            <h2 className="text-4xl font-extrabold md:text-5xl">
              My <span className="text-primary">Certifications</span>
            </h2>
            <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-primary" />
            <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-500">
              Professional certifications that reflect my continuous learning
              and interest in emerging technologies.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {certifications.map((certificate, index) => (
              <motion.div
                key={certificate.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
                className="rounded-3xl border border-blue-100 bg-white p-8 shadow-lg shadow-blue-100/40"
              >
                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-extrabold text-primary">
                  {certificate.number}
                </div>

                <p className="mb-3 text-sm font-bold uppercase tracking-widest text-primary">
                  {certificate.provider}
                </p>

                <h3 className="text-2xl font-extrabold leading-snug text-slate-800">
                  {certificate.title}
                </h3>

                <div className="mt-7 h-1 w-16 rounded-full bg-primary" />

                <p className="mt-5 text-sm font-medium text-slate-500">
                  Professional Certification
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <p className="mb-3 font-semibold tracking-widest text-primary">
              LET'S CONNECT
            </p>
            <h2 className="text-4xl font-extrabold md:text-5xl">
              Get In <span className="text-primary">Touch</span>
            </h2>
            <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-primary" />
            <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-500">
              Have an opportunity or want to discuss a project?
              I'd love to hear from you.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-2">

            {/* CONTACT DETAILS */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl bg-slate-50 p-8 md:p-10"
            >
              <h3 className="text-3xl font-extrabold text-slate-800">
                Let's talk!
              </h3>

              <p className="mt-4 leading-8 text-slate-500">
                I am open to discussing internship opportunities,
                collaborations and software development projects.
              </p>

              <div className="mt-10 space-y-7">

                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                    ✉
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-400">Email Me</p>
                    <a
                      href={`mailto:${emailAddress}`}
                      className="break-all font-bold text-primary hover:underline"
                    >
                      {emailAddress}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                    ⌘
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-400">GitHub</p>
                    <a
                      href="https://github.com/vanshika11267"
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-primary hover:underline"
                    >
                      github.com/vanshika11267
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                    in
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-400">LinkedIn</p>
                    <a
                      href="https://www.linkedin.com/in/vanshika-raj-4167ba344"
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-primary hover:underline"
                    >
                      Connect on LinkedIn
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>

            {/* CONTACT FORM */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl border border-blue-100 bg-white p-8 shadow-xl shadow-blue-100/40 md:p-10"
            >
              <h3 className="mb-7 text-2xl font-extrabold text-slate-800">
                Send Me a Message
              </h3>

              <div className="mb-5">
                <label className="mb-2 block font-semibold text-slate-700">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="mb-5">
                <label className="mb-2 block font-semibold text-slate-700">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="mb-7">
                <label className="mb-2 block font-semibold text-slate-700">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="5"
                  required
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-primary px-8 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Send Message →
              </button>

              <p className="mt-4 text-center text-xs text-slate-400">
                This form opens your email application to send the message.
              </p>
            </motion.form>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col items-center justify-between gap-6 border-b border-slate-700 pb-8 md:flex-row">

            <a href="#home" className="text-3xl font-extrabold text-blue-400">
              Vanshika.
            </a>

            <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-300">
              <a href="#home" className="transition hover:text-blue-400">Home</a>
              <a href="#about" className="transition hover:text-blue-400">About</a>
              <a href="#projects" className="transition hover:text-blue-400">Projects</a>
              <a href="#certifications" className="transition hover:text-blue-400">Certifications</a>
              <a href="#contact" className="transition hover:text-blue-400">Contact</a>
            </div>

            <div className="flex gap-5 font-semibold text-slate-300">
              <a href="https://github.com/vanshika11267" target="_blank" rel="noreferrer" className="transition hover:text-blue-400">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/vanshika-raj-4167ba344" target="_blank" rel="noreferrer" className="transition hover:text-blue-400">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="pt-8 text-center text-sm text-slate-400">
            <p>
              © {new Date().getFullYear()} Vanshika Raj. All rights reserved.
            </p>
            <p className="mt-2">
              Designed & Built with React and Tailwind CSS.
            </p>
          </div>

        </div>
      </footer>

    </main>
  )
}

export default App
