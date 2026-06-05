import profile from "../assets/profile.jpeg";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

function Hero() {
  const roles = [
    "MERN Stack Developer",
    "AI Enthusiast",
    "Problem Solver",
    "Full Stack Developer",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen grid md:grid-cols-2 items-center px-8 md:px-12 pt-20">

      {/* Left Side */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col justify-center"
      >
        <p className="text-white text-2xl mb-2">
          Hello Everyone!, I Am
        </p>

        <h1
          className="
            text-6xl
            md:text-[5.5rem]
            font-extrabold
            leading-none
            bg-gradient-to-r
            from-cyan-400
            via-blue-500
            to-purple-500
            bg-clip-text
            text-transparent
          "
        >
          Dharunika K T
        </h1>

        <div className="h-16 mt-4">
          <AnimatePresence mode="wait">
            <motion.h2
              key={roles[index]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-4xl text-gray-300 font-semibold"
            >
              {roles[index]}
            </motion.h2>
          </AnimatePresence>
        </div>

        <p className="text-gray-400 text-xl mt-8 max-w-2xl leading-9">
          Passionate about building scalable web applications,
          AI-powered solutions and solving real-world problems.
        </p>

        

        {/* Buttons */}
        <div className="flex gap-5 mt-12">
          <a
            href="/resume.pdf"
            className="
              border
              border-cyan-500
              px-8
              py-4
              rounded-2xl
              text-lg
              hover:bg-cyan-500/10
              transition
            "
          >
            Resume
          </a>
        </div>
        {/* Social Icons */}
        <div className="flex gap-8 mt-10 text-4xl">
          <a
            href="https://github.com/Dharunika2301"
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/dharunika-thangaraj-b97008326"
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>
        </div>
      </motion.div>

      {/* Right Side */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="flex justify-center"
      >
        <img
          src={profile}
          alt="Dharunika"
          className="
            w-[450px]
            h-[450px]
            object-cover
            rounded-full
            border-4
            border-cyan-500
            shadow-[0_0_80px_rgba(34,211,238,0.35)]
            hover:scale-105
            transition-all
            duration-500
          "
          style={{ objectPosition: "center 15%" }}
        />
      </motion.div>

    </section>
  );
}

export default Hero;