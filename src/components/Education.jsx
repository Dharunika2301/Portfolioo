import { FaGraduationCap } from "react-icons/fa";

function Education() {
  return (
    <section
      id="education"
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
  Education
</h2>

<p className="text-center text-gray-400 text-xl mb-20">
  My academic journey has equipped me with a strong foundation in
  technology, problem solving and continuous learning.
</p>

        {/* B.Tech Card */}
<div className="bg-[#080014] border border-purple-500/40 rounded-3xl p-10 shadow-[0_0_40px_rgba(168,85,247,0.25)] mb-10">

  <div className="flex flex-col lg:flex-row justify-between gap-10">

    <div className="flex gap-6 flex-1">

      <div className="w-16 h-16 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
        <FaGraduationCap size={30} className="text-purple-400" />
      </div>

      <div>

        <h3 className="text-4xl font-bold mb-3">
          Bachelor of Technology (B.Tech)
        </h3>

        <h4 className="text-2xl font-semibold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-8">
          Chennai Institute of Technology, Anna University
        </h4>

        <ul className="space-y-4 text-gray-300 text-lg">
          <li>• Specialized in Information Technology</li>
          <li>• Won 2 National Level Hackathons Conducted by IIT Delhi and IIT Roorkee</li>
          <li>• Strong foundation in Data Structures, Algorithms and Software Engineering</li>
          <li>• Developed Full Stack applications using React, Node.js and MongoDB</li>
          
          <li>• Worked on AI, Machine Learning and Computer Vision Projects</li>
        </ul>

      </div>

    </div>

    <div className="lg:text-right">
      <p className="text-gray-400 text-2xl">
        Sep 2024 – Apr 2028
      </p>

      <p className="text-gray-400 text-xl mt-2">
        Chennai, India
      </p>

      <p className="text-purple-400 text-3xl font-bold mt-4">
        CGPA: 8.67
      </p>
    </div>

  </div>

</div>

{/* Class 12 Card */}
<div className="bg-[#080014] border border-purple-500/40 rounded-3xl p-10 shadow-[0_0_40px_rgba(168,85,247,0.25)]">

  <div className="flex flex-col lg:flex-row justify-between gap-10">

    <div className="flex gap-6 flex-1">

      <div className="w-16 h-16 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
        <FaGraduationCap size={30} className="text-purple-400" />
      </div>

      <div>

        <h3 className="text-4xl font-bold mb-3">
          Class 12 – Biology with Physics, Chemistry, Mathematics & English
        </h3>

        <h4 className="text-2xl font-semibold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-8">
          Bharath Vidhya Nikketan Higher Secondary School
        </h4>

        <ul className="space-y-4 text-gray-300 text-lg">
          <li>• Scored 568/600 in State Board Examination</li>
          <li>• School Rank 3</li>
          <li>• Subject Topper in Mathematics, Biology and English</li>
          <li>• Active Member of Student Council, Science Club and Sports Club</li>
        </ul>

      </div>

    </div>

    <div className="lg:text-right">
      <p className="text-gray-400 text-2xl">
        June 2022 – March 2024
      </p>

      <p className="text-gray-400 text-xl mt-2">
        Coimbatore, India
      </p>

      <p className="text-purple-400 text-3xl font-bold mt-4">
        94.67%
      </p>
    </div>

  </div>

</div>
</div>
    </section>
  );
}

export default Education;