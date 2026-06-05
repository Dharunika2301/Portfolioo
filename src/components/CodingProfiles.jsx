import { FaGithub } from "react-icons/fa";
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";

function CodingProfiles() {
  return (
    <section
      id="coding"
      className="text-white py-20 px-10"
    >
      <h2 className="text-5xl font-bold mb-10">
        Coding Profiles
      </h2>

      <div className="grid md:grid-cols-4 gap-6">

        {/* GitHub */}
        <a
          href="https://github.com/Dharunika2301"
          target="_blank"
          rel="noreferrer"
          className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300"
        >
          <FaGithub size={40} />
          <h3 className="text-2xl mt-4">GitHub</h3>
          <p className="text-gray-400 mt-2">
            View my projects and repositories.
          </p>
        </a>

        {/* LeetCode */}
        <a
          href="https://leetcode.com/u/Dharunika_kt/"
          className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300"
        >
          <SiLeetcode size={40} />
          <h3 className="text-2xl mt-4">LeetCode</h3>
          <p className="text-gray-400 mt-2">
            Add your LeetCode profile link.
          </p>
        </a>

        {/* GeeksforGeeks */}
        <a
          href="https://www.geeksforgeeks.org/profile/dharunikapi23"
          className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300"
        >
          <SiGeeksforgeeks size={40} />
          <h3 className="text-2xl mt-4">GeeksforGeeks</h3>
          <p className="text-gray-400 mt-2">
            Add your GFG profile link.
          </p>
        </a>

        {/* HackerRank */}
        <a
          href="https://www.hackerrank.com/profile/dharunikakt_it21"
          className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition-all duration-300"
        >
          <SiHackerrank size={40} />
          <h3 className="text-2xl mt-4">HackerRank</h3>
          <p className="text-gray-400 mt-2">
            Add your HackerRank profile link.
          </p>
        </a>

      </div>
    </section>
  );
}

export default CodingProfiles;