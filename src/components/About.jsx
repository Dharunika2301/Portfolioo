import {
  FaLaptopCode,
  FaBrain,
  FaDatabase,
  FaQrcode,
  FaRobot,
  FaChartLine,
} from "react-icons/fa";

function About() {
  const things = [
    {
      icon: <FaLaptopCode size={50} />,
      title: "Full-Stack Development",
      desc: "Building modern web applications using React, Node.js, Express.js and MongoDB with responsive and user-friendly interfaces.",
    },
     {
      icon: <FaQrcode size={50} />,
      title: "Hackathons & Freelancing",
      desc: "Engaging in Hackathons, Networking, Collaborations, freelancing opportunities and build Innovative Solutions.",
    },
    {
      icon: <FaBrain size={50} />,
      title: "Artificial Intelligence",
      desc: "Developing AI-powered solutions including Face Recognition Systems, Intelligent Verification Platforms and Machine Learning models.",
    },
    {
      icon: <FaDatabase size={50} />,
      title: "MERN Stack Projects",
      desc: "Creating scalable full-stack applications with authentication, REST APIs, databases and modern frontend architectures.",
    },

    {
      icon: <FaRobot size={50} />,
      title: "Problem Solving",
      desc: "Applying programming, algorithms and logical thinking to build practical solutions for real-world challenges.",
    },
    {
      icon: <FaChartLine size={50} />,
      title: "Data Analytics",
      desc: "Working with Machine Learning, predictive analytics and intelligent dashboards for business and industrial applications.",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen text-white px-8 py-20"
    >
      <h2 className="text-center text-6xl font-bold mb-6">
        Things I Do
      </h2>

      <p className="text-center text-gray-400 text-xl mb-16">
        Building innovative solutions through Full-Stack Development,
        Artificial Intelligence and Modern Technologies.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {things.map((item, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:scale-105 transition-all duration-300"
          >
            <div className="text-cyan-400 mb-6">
              {item.icon}
            </div>

            <h3 className="text-2xl font-bold mb-4">
              {item.title}
            </h3>

            <p className="text-gray-400 leading-8">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;