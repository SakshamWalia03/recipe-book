import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContextProvider.jsx";
import { Link } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  const { id, image, title, category, chef } = recipe;

  const CATEGORY_COLORS = {
    breakfast: "bg-orange-400",
    lunch: "bg-green-400",
    dinner: "bg-blue-400",
    dessert: "bg-pink-400",
    snack: "bg-purple-400",
    beverage: "bg-cyan-400",
  };

  return (
    <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] flex flex-col">
      <div className="h-44 md:h-48 overflow-hidden border-b-4 border-black bg-gray-100">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            onError={(e) => (e.target.style.display = "none")}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">
            🍽️
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        {category && (
          <span
            className={`inline-block self-start text-xs font-black uppercase tracking-widest px-2 py-0.5 border-2 border-black ${CATEGORY_COLORS[category] || "bg-yellow-400"}`}
          >
            {category}
          </span>
        )}
        <h2 className="text-base md:text-lg font-black uppercase text-black leading-tight flex-1">
          {title}
        </h2>
        {chef && (
          <p className="text-xs font-bold text-black opacity-50 uppercase tracking-wide">
            👨‍🍳 {chef}
          </p>
        )}
        <Link
          to={`/recipes/${id}`}
          className="mt-2 block text-center bg-black text-yellow-400 text-xs font-black uppercase tracking-widest px-4 py-2.5 border-2 border-black shadow-[3px_3px_0px_#000] hover:bg-yellow-400 hover:text-black hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-150"
        >
          View Recipe →
        </Link>
      </div>
    </div>
  );
};

const Recipes = () => {
  const { data } = useContext(RecipeContext);

  return (
    <div>
      <div className="mb-6 md:mb-8">
        <div className="inline-block bg-black text-yellow-400 text-xs font-black tracking-[0.25em] uppercase px-3 py-1 mb-4">
          Collection
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-black uppercase leading-none tracking-tight">
          All{" "}
          <span className="text-white [-webkit-text-stroke:3px_black]">
            Recipes
          </span>
        </h1>
      </div>

      {data.length === 0 ? (
        <div className="border-4 border-black bg-white shadow-[6px_6px_0px_#000] p-8 md:p-12 text-center">
          <p className="text-4xl mb-3">🍽️</p>
          <p className="text-lg font-black uppercase tracking-widest text-black">
            No recipes yet
          </p>
          <p className="text-sm font-medium text-gray-500 mt-1">
            Head to{" "}
            <Link to="/create" className="font-black text-black underline">
              Create
            </Link>{" "}
            to add your first one!
          </p>
        </div>
      ) : (
        <>
          <p className="text-xs font-black uppercase tracking-widest text-black opacity-50 mb-5">
            {data.length} recipe{data.length !== 1 ? "s" : ""} saved
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {data.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Recipes;
