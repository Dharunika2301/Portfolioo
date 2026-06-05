import achievementImg from "../assets/achievementImg.png";
import HandloomImg from "../assets/Handloom.png";
import { FaTrophy, FaLink } from "react-icons/fa";
import { useState } from "react";
import leetcodeImg from "../assets/leetcode.png";
import gfgImg from "../assets/gfg.png";


function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  return (
    <section
      id="achievements"
      className="py-24 px-8 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-center text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Achievements & Accolades
        </h2>

        <p className="text-center text-gray-400 text-xl mb-12">
          Recognitions that mark milestones in my journey of innovation and problem-solving.
        </p>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search achievements..."
            className="
              w-full
              bg-transparent
              border
              border-purple-500/30
              rounded-2xl
              px-6
              py-5
              text-lg
              outline-none
              focus:border-purple-500
            "
          />
        </div>

        {/* Filter Buttons */}
       <div className="flex gap-4 mb-16">

  <button
    onClick={() => setSelectedCategory("All")}
    className={`px-6 py-3 rounded-xl ${
      selectedCategory === "All"
        ? "bg-purple-600"
        : "border border-purple-500/30"
    }`}
  >
    All
  </button>

  <button
    onClick={() => setSelectedCategory("Hackathons")}
    className={`px-6 py-3 rounded-xl ${
      selectedCategory === "Hackathons"
        ? "bg-purple-600"
        : "border border-purple-500/30"
    }`}
  >
    Hackathons
  </button>

  <button
    onClick={() => setSelectedCategory("Coding Profiles")}
    className={`px-6 py-3 rounded-xl ${
      selectedCategory === "Coding Profiles"
        ? "bg-purple-600"
        : "border border-purple-500/30"
    }`}
  >
    Coding Profiles
  </button>

</div>
{/* Show Hackathons */}
{(selectedCategory === "All" ||
  selectedCategory === "Hackathons") && (
  <>

        {/* Achievement Card */}
        <div
          className="
            bg-[#080014]
            border
            border-purple-500/40
            rounded-3xl
            p-8
            shadow-[0_0_40px_rgba(168,85,247,0.25)]
          "
        >
          <div className="flex items-start gap-6">

            <div className="
              w-20 h-20
              rounded-full
              bg-purple-500/10
              flex
              items-center
              justify-center
              border
              border-purple-500/30
            ">
              <FaTrophy
                size={35}
                className="text-purple-400"
              />
            </div>

            <div className="flex-1">

              <h3 className="text-4xl font-bold mb-2">
                Secure Net Hackathon – 1st Prize
              </h3>

              <p className="text-cyan-400 text-xl mb-2">
                January 2026
              </p>

              <p className="text-purple-300 text-2xl mb-8">
                IIT Roorkee & C-DAC NOIDA
              </p>

              <div className="grid md:grid-cols-2 gap-8 items-center">

                <img
                  src={achievementImg}
                  alt="Secure Net Hackathon"
                  className="
                    rounded-2xl
                    border
                    border-white/10
                    hover:scale-105
                    transition
                    duration-500
                  "
                />

                <div>

                  <p className="text-gray-300 text-lg leading-8 mb-6">
                    LAN Security System – Local Network Attack Detection, Mitigation & Recovery System - A comprehensive LAN-level security solution designed to protect enterprise, campus, and SME network environments from internal threats.
                  </p>

                  <a
                    href="https://www.linkedin.com/posts/chennai-institute-of-technology_teamcit-hackathonsuccess-citians-ugcPost-7438157858015182848-KCPV?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFI6HKMByCuJJqYtvLLV_zwMKY28PTfInH0"
                    target="_blank"
                    rel="noreferrer"
                    className="
                      inline-flex
                      items-center
                      gap-3
                      text-purple-400
                      text-xl
                      hover:text-purple-300
                    "
                  >
                    <FaLink />
                    View LinkedIn Post
                  </a>

                </div>

              </div>

            </div>

          </div>
        </div>
        <div
          className="
            bg-[#080014]
            border
            border-purple-500/40
            rounded-3xl
            p-8
            shadow-[0_0_40px_rgba(168,85,247,0.25)]
          "
        >
          <div className="flex items-start gap-6">

            <div className="
              w-20 h-20
              rounded-full
              bg-purple-500/10
              flex
              items-center
              justify-center
              border
              border-purple-500/30
            ">
              <FaTrophy
                size={35}
                className="text-purple-400"
              />
            </div>

            <div className="flex-1">

              <h3 className="text-4xl font-bold mb-2">
                Handloom Hackathon – 2nd Runner Up
              </h3>

              <p className="text-cyan-400 text-xl mb-2">
                August 2025
              </p>

              <p className="text-purple-300 text-2xl mb-8">
                IIT Delhi & Ministry of Textiles
              </p>

              <div className="grid md:grid-cols-2 gap-8 items-center">

                <img
                  src={HandloomImg}
                  alt="Handloom Hackathon"
                  className="
                    rounded-2xl
                    border
                    border-white/10
                    hover:scale-105
                    transition
                    duration-500
                  "
                />

                <div>

                  <p className="text-gray-300 text-lg leading-8 mb-6">
                    LAN Security System – Local Network Attack Detection, Mitigation & Recovery System - A comprehensive LAN-level security solution designed to protect enterprise, campus, and SME network environments from internal threats.
                  </p>

                  <a
                    href="https://www.linkedin.com/posts/dharunika-thangaraj-b97008326_citchennai-handloomhackathon2025-hackathon-activity-7361065575889924099-aIVg?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFI6HKMByCuJJqYtvLLV_zwMKY28PTfInH0"
                    target="_blank"
                    rel="noreferrer"
                    className="
                      inline-flex
                      items-center
                      gap-3
                      text-purple-400
                      text-xl
                      hover:text-purple-300
                    "
                  >
                    <FaLink />
                    View LinkedIn Post
                  </a>

                </div>

              </div>

            </div>

          </div>
        </div>
         </>
         
)}
{(selectedCategory === "All" ||
  selectedCategory === "Coding Profiles") && (
  <div className="space-y-10">

    {/* LeetCode */}
    <div className="bg-[#080014] border border-purple-500/40 rounded-3xl p-8 shadow-[0_0_40px_rgba(168,85,247,0.25)]">

      <h3 className="text-4xl font-bold mb-2">
        LeetCode Profile
      </h3>

      <div className="grid md:grid-cols-2 gap-8 mt-8">

        <img
          src={leetcodeImg}
          alt="LeetCode"
          className="rounded-2xl border border-white/10"
        />

        <div>
          <p className="text-gray-300 text-lg leading-8 mb-6">
            Solved 640+ DSA problems and strengthened problem-solving skills through consistent practice.
          </p>

          <a
            href="https://leetcode.com/u/Dharunika_kt/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 text-purple-400 text-xl"
          >
            <FaLink />
            View Profile
          </a>

        </div>

      </div>

    </div>

    {/* GeeksForGeeks */}
    <div className="bg-[#080014] border border-purple-500/40 rounded-3xl p-8 shadow-[0_0_40px_rgba(168,85,247,0.25)]">

      <h3 className="text-4xl font-bold mb-2">
        GeeksforGeeks Profile
      </h3>

      <div className="grid md:grid-cols-2 gap-8 mt-8">

        <img
          src={gfgImg}
          alt="GFG"
          className="rounded-2xl border border-white/10"
        />

        <div>

          <p className="text-gray-300 text-lg leading-8 mb-6">
            Practiced Data Structures, Algorithms and Competitive Programming problems.
          </p>

          <a
            href="https://www.geeksforgeeks.org/profile/dharunikapi23?tab=activity"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 text-purple-400 text-xl"
          >
            <FaLink />
            View Profile
          </a>

        </div>

      </div>

    </div>

  

  </div>
)}
        
        

      </div>
    </section>
  );
}

export default Achievements;