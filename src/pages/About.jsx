const About = () => {
  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="inline-block bg-black text-yellow-400 text-xs font-black tracking-[0.25em] uppercase px-3 py-1 mb-4">
          🌿 100% Vegetarian
        </div>
        <h1 className="text-6xl font-black text-black uppercase leading-none tracking-tight">
          About
          <br />
          <span className="text-white [-webkit-text-stroke:3px_black]">Us</span>
        </h1>
      </div>

      {/* Mission */}
      <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-8 mb-6">
        <p className="text-xs font-black uppercase tracking-widest text-green-600 mb-3">
          Our Mission
        </p>
        <p className="text-base font-medium text-gray-700 leading-relaxed">
          We believe the best food comes from the earth. RecipeBook is a 100%
          pure vegetarian recipe collection - a place to discover, save, and
          share wholesome plant-based dishes that are full of flavour and
          goodness.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { value: "🌱", label: "Pure Veg Only" },
          { value: "∞", label: "Recipes" },
          { value: "0🥩", label: "Meat. Ever." },
        ].map(({ value, label }) => (
          <div
            key={label}
            className="bg-green-400 text-black border-4 border-black shadow-[4px_4px_0px_#000] p-5 text-center"
          >
            <p className="text-3xl font-black">{value}</p>
            <p className="text-xs font-black uppercase tracking-widest mt-1 opacity-60">
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="space-y-4">
        {[
          {
            emoji: "🥦",
            title: "Veggies First",
            desc: "Every recipe is strictly vegetarian - no meat, no fish, no compromise.",
          },
          {
            emoji: "📸",
            title: "Add Images",
            desc: "Paste any image URL to give your recipe a visual identity.",
          },
          {
            emoji: "🏷️",
            title: "Categories",
            desc: "Organised by Breakfast, Lunch, Dinner, Dessert, Snack, or Beverage.",
          },
          {
            emoji: "⚡",
            title: "Instant Save",
            desc: "Recipes are saved instantly and available across the app.",
          },
        ].map(({ emoji, title, desc }) => (
          <div
            key={title}
            className="flex items-start gap-5 bg-white border-4 border-black shadow-[4px_4px_0px_#000] p-5 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-150"
          >
            <span className="text-3xl">{emoji}</span>
            <div>
              <p className="text-sm font-black uppercase tracking-widest text-black">
                {title}
              </p>
              <p className="text-sm font-medium text-gray-600 mt-0.5">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div className="mt-8 border-4 border-dashed border-black p-5 text-center">
        <p className="text-sm font-black uppercase tracking-widest text-black">
          🌿 Eat green. Live clean. Cook with love.
        </p>
      </div>
    </div>
  );
};

export default About;
