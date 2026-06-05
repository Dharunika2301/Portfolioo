function SkillCard({ image, name }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center hover:scale-105 hover:border-cyan-400/50 transition-all duration-300">
      <img
        src={image}
        alt={name}
        className="w-24 h-24 mx-auto object-contain"
      />

      <h3 className="mt-4 text-xl font-semibold">
        {name}
      </h3>
    </div>
  );
}

export default SkillCard;