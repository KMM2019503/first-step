const Skills = () => {
  const skills = ["React", "TypeScript", "Tailwind CSS", "GSAP", "Node.js", "Vite"]

  return (
    <section id="skills" className='min-h-screen flex flex-col justify-center items-center bg-gray-800 text-white'>
      <h2 className='text-3xl font-bold mb-8'>Skills</h2>
      <div className="flex flex-wrap justify-center gap-4 max-w-3xl">
        {skills.map((skill) => (
          <div key={skill} className="px-6 py-3 bg-gray-700 rounded-full hover:bg-indigo-600 transition-colors cursor-default">
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
