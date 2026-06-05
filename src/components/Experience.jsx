function Experience() {
  const experiences = [
    {
      role: "MERN Stack Developer Intern",
      company: "App Innovation Technology",
      duration: "May 2025 - June 2025",
      location: "Coimbatore, Tamil Nadu",
      color: "from-cyan-400 to-blue-500",
      skills: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Git",
      ],
      points: [
        "Developed full-stack applications using MERN Stack.",
        "Built REST APIs and authentication modules.",
        "Worked with MongoDB database design and optimization.",
        "Created responsive and modern user interfaces.",
      ],
    },

    {
      role: "Machine Learning Intern",
      company: "AppIn Technology",
      duration: "November 2025",
      location: "Coimbatore, Tamil Nadu",
      color: "from-purple-400 to-pink-500",
      skills: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-Learn",
        "ML",
      ],
      points: [
        "Performed data preprocessing and feature engineering.",
        "Trained and evaluated machine learning models.",
        "Built predictive analytics solutions.",
        "Worked on real-world AI use cases.",
      ],
    },

    {
      role: "AWS Cloud Computing Intern",
      company: "Pumo Technovation",
      duration: "April 2026 - May 2026",
      location: "Coimbatore, Tamil Nadu",
      color: "from-blue-400 to-cyan-400",
      skills: [
        "AWS",
        "EC2",
        "S3",
        "IAM",
        "Linux",
      ],
      points: [
        "Worked with AWS cloud infrastructure.",
        "Managed EC2 virtual machines and S3 storage.",
        "Learned cloud deployment strategies.",
        "Explored networking and cloud security concepts.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 px-8 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <h2
          className="
            text-center
            text-6xl
            font-bold
            mb-6
            bg-gradient-to-r
            from-purple-400
            to-cyan-400
            bg-clip-text
            text-transparent
          "
        >
          Experience
        </h2>

        <p className="text-center text-gray-400 text-xl mb-20">
          Professional internships that shaped my technical
          expertise and industry experience.
        </p>

        <div className="space-y-12">

          {experiences.map((exp, index) => (
            <div
              key={index}
              className="
                relative
                bg-[#080014]
                border
                border-purple-500/30
                rounded-3xl
                p-10
                backdrop-blur-xl
                shadow-[0_0_35px_rgba(168,85,247,0.20)]
                hover:border-cyan-400/50
                transition-all
                duration-500
              "
            >

              <div className="grid lg:grid-cols-3 gap-10">

                <div>

                  <h3
                    className={`
                      text-4xl
                      font-bold
                      mb-3
                      bg-gradient-to-r
                      ${exp.color}
                      bg-clip-text
                      text-transparent
                    `}
                  >
                    {exp.role}
                  </h3>

                  <p className="text-2xl text-white mb-2">
                    {exp.company}
                  </p>

                  <p className="text-gray-400">
                    {exp.duration}
                  </p>

                  <p className="text-gray-500 mt-2">
                    📍 {exp.location}
                  </p>

                </div>

                <div>

                  <h4 className="text-xl font-semibold mb-4">
                    Responsibilities
                  </h4>

                  <ul className="space-y-3 text-gray-300">

                    {exp.points.map((point, i) => (
                      <li key={i}>
                        • {point}
                      </li>
                    ))}

                  </ul>

                </div>

                <div>

                  <h4 className="text-xl font-semibold mb-4">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-3">

                    {exp.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="
                          px-4
                          py-2
                          rounded-full
                          bg-purple-500/10
                          border
                          border-purple-500/30
                          text-purple-300
                        "
                      >
                        {skill}
                      </span>
                    ))}

                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;