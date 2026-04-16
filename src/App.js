import React, { useState } from "react";
import "./index.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-[#0d1117] text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* NAV */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-blue-600 text-white shadow-md">
        <h1 className="font-bold text-lg">Sudayon.dev</h1>

        <div className="flex items-center gap-4">
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#skills" className="hover:underline">Skills</a>
          <a href="#contact" className="hover:underline">Contact</a>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-white text-blue-600 px-3 py-1 rounded"
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <header className="max-w-5xl mx-auto px-6 py-10 flex flex-col md:flex-row gap-6 items-center">
        <div className="w-28 h-28 rounded-full bg-blue-500 flex items-center justify-center text-white text-3xl font-bold">
          GS
        </div>

        <div>
          <h2 className="text-3xl font-bold">Gian Kyle Sudayon</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Frontend Developer • React • UI/UX Enthusiast
          </p>
        </div>
      </header>

      {/* MAIN GRID */}
      <main className="max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-6">

        {/* SIDEBAR */}
        <aside className="space-y-4">

          <div className="p-4 rounded bg-white dark:bg-[#161b22] text-gray-900 dark:text-gray-100 shadow">
            <h3 className="font-bold mb-2">About</h3>
            <p className="text-sm">
              Passionate web developer focused on React and UI design.
            </p>
          </div>

          <div className="p-4 rounded bg-white dark:bg-[#161b22] text-gray-900 dark:text-gray-100 shadow">
            <h3 className="font-bold mb-2">Education</h3>
            <p className="text-sm">
              BS Information Technology<br />
              University of Cordilleras
            </p>
          </div>

          <div className="p-4 rounded bg-white dark:bg-[#161b22] text-gray-900 dark:text-gray-100 shadow">
            <h3 className="font-bold mb-2">Contact</h3>
            <p className="text-sm">sudayondev@gmail.com</p>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <section className="md:col-span-2 space-y-8">

          {/* PROJECTS */}
          <div id="projects">
            <h2 className="text-2xl font-bold mb-4">Projects</h2>

            <div className="space-y-4">
              {["Portfolio Website", "E-commerce UI", "Task Manager", "CurioLearn"].map(
                (p, i) => (
                  <div
                    key={i}
                    className="p-4 rounded bg-white dark:bg-[#161b22] text-gray-900 dark:text-gray-100 shadow hover:scale-[1.02] transition"
                  >
                    <h3 className="font-semibold">{p}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      React + Tailwind project
                    </p>
                  </div>
                )
              )}
            </div>
          </div>

          {/* SKILLS */}
          <div id="skills">
            <h2 className="text-2xl font-bold mb-4">Skills</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {["HTML", "CSS", "JavaScript", "React"].map((s) => (
                <div
                  key={s}
                  className="p-3 text-center rounded bg-gray-100 dark:bg-[#161b22] text-gray-900 dark:text-gray-100 shadow"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div id="contact">
            <h2 className="text-2xl font-bold mb-4">Contact</h2>

            <ContactForm />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="text-center py-10 text-sm text-gray-500">
        © {new Date().getFullYear()} Sudayon.dev
      </footer>
    </div>
  );
}

/* CONTACT FORM */
function ContactForm() {
  const [email, setEmail] = useState("");

  const submit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      alert("Invalid email");
    } else {
      alert("Message sent!");
    }
  };

  return (
    <form
      onSubmit={submit}
      className="p-4 rounded bg-white dark:bg-[#161b22] text-gray-900 dark:text-gray-100 shadow space-y-3"
    >
      <input
        type="email"
        placeholder="Enter email"
        className="w-full p-2 border rounded bg-white text-gray-900 dark:bg-gray-800 dark:text-white"
        onChange={(e) => setEmail(e.target.value)}
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
        Submit
      </button>
    </form>
  );
}