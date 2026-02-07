const Experience = () => {
  return (
    <section id="experience" className='min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white'>
      <h2 className='text-3xl font-bold mb-8'>Experience</h2>
      <div className="space-y-4">
        <div className="p-6 bg-gray-800 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold text-indigo-400">Senior Web Developer</h3>
          <p className="text-sm text-gray-400">2023 - Present</p>
          <p className="mt-2 text-gray-300">Leading frontend development teams and architecting scalable solutions.</p>
        </div>
        <div className="p-6 bg-gray-800 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold text-indigo-400">Frontend Developer</h3>
          <p className="text-sm text-gray-400">2021 - 2023</p>
          <p className="mt-2 text-gray-300">Building responsive and interactive user interfaces using React and Tailwind.</p>
        </div>
      </div>
    </section>
  )
}

export default Experience
