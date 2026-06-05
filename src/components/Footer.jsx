import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="
        border-t
        border-purple-500/20
        bg-black/80
        backdrop-blur-xl
        text-white
        py-8
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-8
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-6
        "
      >

        {/* Left Side */}
        <div className="text-lg text-gray-300">
          With{" "}
          <FaHeart
            className="inline text-red-500 mx-1"
          />
          by{" "}
          <span className="font-semibold text-white">
            Dharunika K T
          </span>
        </div>

        {/* Right Side */}
        <div className="flex flex-wrap items-center gap-8 text-lg">

          <a
            href="https://www.linkedin.com/in/dharunika-thangaraj-b97008326"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-cyan-400 transition"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a
            href="https://instagram.com/dharun.ika"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-cyan-400 transition"
          >
            <FaInstagram />
            Instagram
          </a>

          <a
            href="mailto:dharunikathangaraj@gmail.com"
            className="flex items-center gap-2 hover:text-cyan-400 transition"
          >
            <FaEnvelope />
            Email
          </a>

          <a
            href="https://github.com/Dharunika2301"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 hover:text-cyan-400 transition"
          >
            <FaGithub />
            GitHub
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;