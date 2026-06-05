import SkillCard from "./SkillCard";

import html from "../assets/skills/html.jpg";
import css from "../assets/skills/css.png";
import react from "../assets/skills/react.jpg";
import tailwind from "../assets/skills/tailwindcsslogo.webp";

import java from "../assets/skills/java.webp";
import cpp from "../assets/skills/c++.jpg";
import sql from "../assets/skills/sql.png";
import python from "../assets/skills/python.jpg";

import flask from "../assets/skills/flask.jpg";
import nodejs from "../assets/skills/nodejs.jpg";
import mongodb from "../assets/skills/mongodb.jpg";
import mysql from "../assets/skills/mysql.jpg";

import docker from "../assets/skills/docker.jpg";
import git from "../assets/skills/git.png";
import github from "../assets/skills/github.jpg";
import linux from "../assets/skills/linux.png";

import pandas from "../assets/skills/pandas.png";
import pytorch from "../assets/skills/pytorch.webp";
import numpy from "../assets/skills/numpy.png";
import sklearn from "../assets/skills/scikitlearn.jpg";

import ds from "../assets/skills/ds.jpg";
import network from "../assets/skills/network.jpg";
import os from "../assets/skills/os.avif";
import dbms from "../assets/skills/dbms.webp";
import oop from "../assets/skills/OOP.jpg";
import ml from "../assets/skills/ML.jpg";
const categories = [
  {
    title: "Programming Languages",
    skills: [
      "Python",
      "JavaScript",
      "Java",
      "C++",
      "SQL",
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      "HTML",
      "CSS",
      "React",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "PostgreSQL",
    ],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "TensorFlow",
      "PyTorch",
      "NumPy",
      "Pandas",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "Docker",
      "Git",
      "GitHub",
      "Linux",
      "Azure",
    ],
  },
  {
    title: "Computer Science Fundamentals",
    skills: [
      "Data Structures",
      "Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

function Skills() {

    return (
  <section id="skills" className="py-24 px-10 text-white">
    <div className="text-center mb-20">
      <h2 className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
        Technical Expertise
      </h2>

      <p className="text-gray-400 mt-6 text-xl">
        Technologies and tools I use to build scalable applications and AI solutions.
      </p>
    </div>

    {/* Programming Languages */}
    <div className="mb-20">
      <h3 className="text-4xl font-bold mb-8">Programming Languages</h3>

      <div className="grid md:grid-cols-5 gap-6">
        <SkillCard image={python} name="Python" />
        <SkillCard image={java} name="Java" />
        <SkillCard image={cpp} name="C++" />
        <SkillCard image={sql} name="SQL" />
      </div>
    </div>

    {/* Frontend */}
    <div className="mb-20">
      <h3 className="text-4xl font-bold mb-8">Frontend & Design</h3>

      <div className="grid md:grid-cols-5 gap-6">
        <SkillCard image={html} name="HTML" />
        <SkillCard image={css} name="CSS" />
        <SkillCard image={react} name="React" />
        <SkillCard image={tailwind} name="Tailwind CSS" />
      </div>
    </div>

    {/* Backend */}
    <div className="mb-20">
      <h3 className="text-4xl font-bold mb-8">Backend & Database</h3>

      <div className="grid md:grid-cols-5 gap-6">
        <SkillCard image={nodejs} name="Node.js" />
        <SkillCard image={mongodb} name="MongoDB" />
        <SkillCard image={mysql} name="MySQL" />
        <SkillCard image={flask} name="Flask" />
      </div>
    </div>

    {/* DevOps */}
    <div className="mb-20">
      <h3 className="text-4xl font-bold mb-8">DevOps & Cloud</h3>

      <div className="grid md:grid-cols-5 gap-6">
        <SkillCard image={docker} name="Docker" />
        <SkillCard image={git} name="Git" />
        <SkillCard image={github} name="GitHub" />
        <SkillCard image={linux} name="Linux" />
      </div>
    </div>

    {/* AI & ML */}
    <div className="mb-20">
      <h3 className="text-4xl font-bold mb-8">AI & Machine Learning</h3>

      <div className="grid md:grid-cols-5 gap-6">
        <SkillCard image={pytorch} name="PyTorch" />
        <SkillCard image={numpy} name="NumPy" />
        <SkillCard image={pandas} name="Pandas" />
        <SkillCard image={sklearn} name="Scikit Learn" />
      </div>
    </div>

    {/* CS Fundamentals */}
    <div className="mb-20">
      <h3 className="text-4xl font-bold mb-8">CS Fundamentals</h3>

      <div className="grid md:grid-cols-5 gap-6">
        <SkillCard image={ds} name="Data Structures" />
        <SkillCard image={network} name="Networking" />
        <SkillCard image={os} name="Operating Systems" />
        <SkillCard image={dbms} name="DBMS" />
        <SkillCard image={oop} name="OOP" />
        <SkillCard image={ml} name="Machine Learning" />
      </div>
    </div>
  </section>
);
}

export default Skills;