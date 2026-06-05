import faceid from "../assets/projects/faceid.png";
import jobportal from "../assets/projects/jobportal.png";
import weavers from "../assets/projects/weavers.png";
import ecommerce from "../assets/projects/ecommerce.png";
import securenet from "../assets/projects/securenet.jpeg";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "AI Digital Identity Trust Platform",
      image: faceid,
      description:
        "AI-powered face recognition and digital identity verification platform designed to provide secure authentication, user verification and trust management using advanced machine learning techniques.",

      stack: [
        "React",
        "Node.js",
        "MongoDB",
        "Face Recognition",
        "JWT Authentication",
      ],

      achievements: [
        "Real-time Face Verification",
        "Identity Trust Scoring",
        "AI Fraud Detection",
      ],

      github: "https://github.com/Dharunika2301/AI-Digital-Identity-Trust-Platform",
      demo: "#",
    },

    {
      title: "Job Portal",
      image: jobportal,
      description:
        "Full-stack recruitment platform connecting job seekers and recruiters with secure authentication, profile building, job posting and application tracking.",

      stack: [
        "React",
        "Express.js",
        "Node.js",
        "MongoDB",
        "JWT",
      ],

      achievements: [
        "Role Based Authentication",
        "Resume Upload System",
        "Application Tracking",
      ],

      github: "https://github.com/Dharunika2301/Job-Portal",
      demo: "#",
    },

    {
      title: "Smart Production Tracking For Weavers",
      image: weavers,
      description:
        "Production analytics platform helping weavers monitor productivity, yarn inventory, income tracking and operational efficiency.",

      stack: [
        "React",
        "Node.js",
        "MongoDB",
        "Analytics Dashboard",
      ],

      achievements: [
        "Production Analytics",
        "Inventory Management",
        "Income Tracking",
      ],

      github: "https://github.com/Dharunika2301/Weaver-App",
      demo: "#",
    },

    {
      title: "E-Commerce Website",
      image: ecommerce,
      description:
        "Modern online shopping platform featuring product browsing, authentication, shopping cart and responsive user interface.",

      stack: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],

      achievements: [
        "Cart Management",
        "Product Management",
        "Responsive Design",
      ],

      github: "https://github.com/Dharunika2301/titan",
      demo: "#",
    },

    {
      title: "LAN Security System",
      image: securenet,
      description:
        "Comprehensive LAN-level security solution designed to detect, mitigate and recover from network attacks including ARP spoofing, DNS spoofing and MAC flooding.",

      stack: [
        "Python",
        "Flask",
        "Scapy",
        "Linux",
        "Network Security",
      ],

      achievements: [
        "Real-Time Attack Detection",
        "Automated Mitigation",
        "Network Recovery",
        "Security Dashboard",
      ],

      github: "https://github.com/Vendhan1512/Securenet-",
      demo: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 px-8 text-white"
    >
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center text-6xl font-bold mb-20 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
      >
        Featured Projects
      </motion.h2>

      <div className="space-y-16">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="
              bg-white/5
              backdrop-blur-xl
              border
              border-purple-500/20
              rounded-3xl
              overflow-hidden
              shadow-[0_0_40px_rgba(168,85,247,0.15)]
              hover:shadow-[0_0_60px_rgba(168,85,247,0.35)]
              hover:border-purple-400
              transition-all
              duration-500
            "
          >
            <div className="grid lg:grid-cols-2">

              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    h-full
                    object-contain
    
                  "
                />
              </div>

              <div className="p-10">

                <h3 className="text-4xl font-bold text-purple-400 mb-6">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-8 mb-8">
                  {project.description}
                </p>

                <h4 className="text-2xl font-semibold mb-4">
                  Tech Stack
                </h4>

                <div className="flex flex-wrap gap-3 mb-8">
                  {project.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-purple-500/20
                        border
                        border-purple-500/30
                        text-sm
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h4 className="text-2xl font-semibold mb-4">
                  Achievements
                </h4>

                <div className="flex flex-wrap gap-3 mb-8">
                  {project.achievements.map((item, i) => (
                    <span
                      key={i}
                      className="
                        px-4
                        py-2
                        rounded-full
                        bg-cyan-500/20
                        border
                        border-cyan-500/30
                        text-sm
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex items-center gap-2
                      px-6 py-3
                      rounded-xl
                      border
                      border-purple-400
                      hover:bg-purple-500/20
                      transition
                    "
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex items-center gap-2
                      px-6 py-3
                      rounded-xl
                      bg-cyan-500
                      hover:bg-cyan-400
                      text-black
                      font-semibold
                      transition
                    "
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                </div>

              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;