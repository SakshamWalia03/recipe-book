import { Link } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  const { id, image, title, category } = recipe;

  return (
    <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] flex flex-col">
      {/* Image */}
      <div className="h-48 overflow-hidden border-b-4 border-black bg-gray-100">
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

      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Category */}
        {category && (
          <span className="inline-block self-start bg-yellow-400 border-2 border-black text-black text-xs font-black uppercase tracking-widest px-2 py-0.5">
            {category}
          </span>
        )}

        {/* Title */}
        <h2 className="text-lg font-black uppercase text-black leading-tight flex-1">
          {title}
        </h2>

        {/* View Button */}
        <Link
          to={`/recipes/${id}`}
          className="mt-auto block text-center bg-black text-yellow-400 text-xs font-black uppercase tracking-widest px-4 py-3 border-2 border-black shadow-[3px_3px_0px_#000] hover:bg-yellow-400 hover:text-black transition-all duration-150 active:shadow-none active:translate-x-0.5 active:translate-y-0.5"
        >
          View Recipe →
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;
