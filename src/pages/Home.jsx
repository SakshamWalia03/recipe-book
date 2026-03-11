import { useContext } from "react";
import { Link } from "react-router-dom";
import { RecipeContext } from "../context/RecipeContextProvider.jsx";

const CATEGORY_COLORS = {
  breakfast: "bg-orange-400",
  lunch: "bg-green-400",
  dinner: "bg-blue-400",
  dessert: "bg-pink-400",
  snack: "bg-purple-400",
  beverage: "bg-cyan-400",
};

const Home = () => {
  const { data } = useContext(RecipeContext);
  const featured = data.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <div className="border-4 border-black shadow-[8px_8px_0px_#000] mb-8 md:mb-10 overflow-hidden">
        <div className="flex h-3">
          <div className="flex-1 bg-red-400" />
          <div className="flex-1 bg-orange-400" />
          <div className="flex-1 bg-yellow-400" />
          <div className="flex-1 bg-green-400" />
          <div className="flex-1 bg-blue-400" />
          <div className="flex-1 bg-purple-400" />
        </div>
        <div className="bg-white p-6 md:p-10">
          <p className="text-green-600 text-xs font-black tracking-[0.3em] uppercase mb-3">
            🌿 100% Pure Vegetarian
          </p>
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none tracking-tight mb-4">
            <span className="text-black">Cook.</span>{" "}
            <span className="bg-yellow-400 px-2">Eat.</span>{" "}
            <span className="text-black">Repeat.</span>
          </h1>
          <p className="text-gray-500 text-sm font-medium max-w-sm leading-relaxed mb-6 md:mb-8">
            Discover and save the best vegetarian recipes from India's finest
            chefs.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <Link
              to="/recipes"
              className="w-full sm:w-auto text-center bg-yellow-400 text-black text-xs font-black uppercase tracking-widest px-6 py-3 border-4 border-black shadow-[4px_4px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-150"
            >
              Browse Recipes →
            </Link>
            <Link
              to="/create"
              className="w-full sm:w-auto text-center bg-green-400 text-black text-xs font-black uppercase tracking-widest px-6 py-3 border-4 border-black shadow-[4px_4px_0px_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-150"
            >
              + Add Recipe
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 md:gap-4 mb-8 md:mb-10">
        {[
          { value: data.length, label: "Recipes", color: "bg-orange-400" },
          {
            value: [...new Set(data.map((r) => r.chef).filter(Boolean))].length,
            label: "Chefs",
            color: "bg-blue-400",
          },
          {
            value: [...new Set(data.map((r) => r.category).filter(Boolean))]
              .length,
            label: "Categories",
            color: "bg-green-400",
          },
        ].map(({ value, label, color }) => (
          <div
            key={label}
            className={`${color} border-4 border-black shadow-[4px_4px_0px_#000] p-3 md:p-5 text-center`}
          >
            <p className="text-3xl md:text-4xl font-black text-black">
              {value}
            </p>
            <p className="text-xs font-black uppercase tracking-widest text-black opacity-60 mt-1 hidden sm:block">
              {label}
            </p>
            <p className="text-[10px] font-black uppercase text-black opacity-60 mt-1 sm:hidden">
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Featured Recipes */}
      {featured.length > 0 && (
        <div className="mb-8 md:mb-10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-black opacity-50 mb-1">
                Handpicked
              </p>
              <h2 className="text-3xl md:text-4xl font-black uppercase text-black leading-none">
                Featured{" "}
                <span className="text-white [-webkit-text-stroke:2px_black]">
                  Recipes
                </span>
              </h2>
            </div>
            <Link
              to="/recipes"
              className="text-xs font-black uppercase tracking-widest text-black underline underline-offset-4 hover:text-yellow-600 transition-colors shrink-0"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((recipe) => (
              <div
                key={recipe.id}
                className="bg-white border-4 border-black shadow-[5px_5px_0px_#000] flex flex-col"
              >
                <div className="h-40 overflow-hidden border-b-4 border-black bg-gray-100">
                  {recipe.image ? (
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover"
                      onError={(e) => (e.target.style.display = "none")}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl">
                      🍽️
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <span
                    className={`self-start text-xs font-black uppercase tracking-widest px-2 py-0.5 border-2 border-black ${CATEGORY_COLORS[recipe.category] || "bg-yellow-400"}`}
                  >
                    {recipe.category}
                  </span>
                  <h3 className="text-base font-black uppercase text-black leading-tight flex-1">
                    {recipe.title}
                  </h3>
                  <p className="text-xs font-bold text-black opacity-50 uppercase tracking-wide">
                    👨‍🍳 {recipe.chef}
                  </p>
                  <Link
                    to={`/recipes/${recipe.id}`}
                    className="mt-2 block text-center bg-black text-yellow-400 text-xs font-black uppercase tracking-widest px-4 py-2.5 border-2 border-black hover:bg-yellow-400 hover:text-black transition-all duration-150"
                  >
                    View →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="border-4 border-dashed border-black p-6 md:p-8 text-center">
        <p className="text-xl md:text-2xl font-black uppercase text-black mb-2">
          Got a recipe to share?
        </p>
        <p className="text-sm font-medium text-black opacity-60 mb-5">
          Add it to the collection and inspire others.
        </p>
        <Link
          to="/create"
          className="inline-block bg-black text-yellow-400 text-xs font-black uppercase tracking-widest px-8 py-3 border-4 border-black shadow-[4px_4px_0px_#000] hover:bg-yellow-400 hover:text-black transition-all duration-150 active:shadow-none active:translate-x-1 active:translate-y-1"
        >
          + Create Recipe
        </Link>
      </div>
    </div>
  );
};

export default Home;
